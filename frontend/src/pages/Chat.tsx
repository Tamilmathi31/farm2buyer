import React, { useEffect, useState, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { 
  MessageSquare, Send, User, ShieldCheck, Phone, Trash2, 
  X, PhoneCall, PhoneOff, Mic, MicOff, Volume2, Sparkles, PhoneMissed
} from 'lucide-react';
import { BackButton } from '../components/BackButton';
import { io, Socket } from 'socket.io-client';

export const Chat: React.FC = () => {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const partnerIdFromQuery = searchParams.get('partnerId');

  const [conversations, setConversations] = useState<any[]>([]);
  const [activePartner, setActivePartner] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);

  // Socket & WebRTC In-App Call States
  const socketRef = useRef<Socket | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);

  const [callState, setCallState] = useState<'IDLE' | 'CALLING' | 'INCOMING' | 'CONNECTED'>('IDLE');
  const [incomingCaller, setIncomingCaller] = useState<{ id: string; name: string; avatar?: string } | null>(null);
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const callTimerRef = useRef<any>(null);

  const fetchConversations = async () => {
    try {
      const res = await api.get('/chat/conversations');
      const convs = res.data.conversations || [];
      setConversations(convs);

      if (partnerIdFromQuery) {
        const found = convs.find((c: any) => c.partner.id === partnerIdFromQuery);
        if (found) setActivePartner(found.partner);
        else {
          try {
            const userRes = await api.get(`/user/${partnerIdFromQuery}`);
            setActivePartner(userRes.data.user || { id: partnerIdFromQuery, name: "Partner" });
          } catch {
            setActivePartner({ id: partnerIdFromQuery, name: "Farmer / Buyer Partner" });
          }
        }
      } else if (convs.length > 0) {
        setActivePartner(convs[0].partner);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCurrentMessages = () => {
    if (activePartner?.id) {
      api.get(`/chat/messages/${activePartner.id}`).then((res) => {
        setMessages(res.data.messages || []);
        if (res.data.partner) {
          setActivePartner((prev: any) => ({ ...prev, ...res.data.partner }));
        }
      });
    }
  };

  useEffect(() => {
    if (user?.id) {
      fetchConversations();

      const backendUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const socket = io(backendUrl);
      socketRef.current = socket;

      socket.emit('register_user', user.id);

      socket.on('incoming_call', (data: { callerId: string; callerName: string; callerAvatar?: string }) => {
        setIncomingCaller({
          id: data.callerId,
          name: data.callerName,
          avatar: data.callerAvatar
        });
        setCallState('INCOMING');
      });

      socket.on('call_accepted', () => {
        setCallState('CONNECTED');
        startTimer();
      });

      socket.on('call_rejected', () => {
        if (activePartner?.id) {
          api.post('/chat/log-call', { receiverId: activePartner.id, callType: 'DECLINED' }).finally(() => fetchCurrentMessages());
        }
        alert("Call was declined.");
        cleanupCall();
      });

      socket.on('call_ended', () => {
        cleanupCall();
        fetchCurrentMessages();
      });

      socket.on('call_unavailable', () => {
        if (activePartner?.id) {
          api.post('/chat/log-call', { receiverId: activePartner.id, callType: 'MISSED' }).finally(() => fetchCurrentMessages());
        }
        alert("User is currently offline. A missed call notification was sent.");
        cleanupCall();
      });

      socket.on('new_message', (msg) => {
        setMessages((prev) => [...prev, msg]);
        fetchConversations();
      });

      return () => {
        socket.disconnect();
      };
    }
  }, [user?.id, partnerIdFromQuery]);

  useEffect(() => {
    fetchCurrentMessages();
  }, [activePartner?.id]);

  const startTimer = () => {
    setCallDuration(0);
    if (callTimerRef.current) clearInterval(callTimerRef.current);
    callTimerRef.current = setInterval(() => {
      setCallDuration((prev) => prev + 1);
    }, 1000);
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Start In-App Audio Call
  const handleStartInAppCall = async () => {
    if (!activePartner?.id) return;
    setCallState('CALLING');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      localStreamRef.current = stream;
    } catch (err) {
      console.warn("Microphone permission notice", err);
    }

    if (socketRef.current) {
      socketRef.current.emit('call_user', {
        callerId: user?.id,
        callerName: user?.name,
        callerAvatar: user?.avatar,
        receiverId: activePartner.id
      });
    }
  };

  // Accept Incoming Call
  const handleAcceptCall = async () => {
    if (!incomingCaller) return;
    setCallState('CONNECTED');
    startTimer();

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      localStreamRef.current = stream;
    } catch (err) {
      console.warn("Microphone stream warning", err);
    }

    if (socketRef.current) {
      socketRef.current.emit('answer_call', { to: incomingCaller.id });
    }
  };

  // Decline Incoming Call
  const handleDeclineCall = () => {
    if (incomingCaller) {
      if (socketRef.current) {
        socketRef.current.emit('reject_call', { to: incomingCaller.id });
      }
      api.post('/chat/log-call', { receiverId: incomingCaller.id, callType: 'DECLINED' }).finally(() => fetchCurrentMessages());
    }
    cleanupCall();
  };

  // End Current Call
  const handleEndCall = () => {
    const targetId = activePartner?.id || incomingCaller?.id;
    if (targetId) {
      if (socketRef.current) {
        socketRef.current.emit('end_call', { to: targetId });
      }

      if (callState === 'CONNECTED') {
        api.post('/chat/log-call', { receiverId: targetId, callType: 'COMPLETED', duration: callDuration }).finally(() => fetchCurrentMessages());
      } else if (callState === 'CALLING') {
        api.post('/chat/log-call', { receiverId: targetId, callType: 'MISSED' }).finally(() => fetchCurrentMessages());
      }
    }
    cleanupCall();
  };

  const cleanupCall = () => {
    setCallState('IDLE');
    setIncomingCaller(null);
    setCallDuration(0);
    setIsMuted(false);
    if (callTimerRef.current) clearInterval(callTimerRef.current);
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((track) => track.stop());
      localStreamRef.current = null;
    }
  };

  const toggleMute = () => {
    if (localStreamRef.current) {
      localStreamRef.current.getAudioTracks().forEach((track) => {
        track.enabled = isMuted;
      });
    }
    setIsMuted(!isMuted);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !activePartner?.id) return;

    try {
      const res = await api.post('/chat/send', {
        receiverId: activePartner.id,
        text: text.trim()
      });

      setMessages((prev) => [...prev, res.data.message]);
      setText('');
      fetchConversations();
    } catch (err) {
      alert("Failed to send message");
    }
  };

  const handleDeleteMessage = async (messageId: string) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;

    try {
      await api.delete(`/chat/message/${messageId}`);
      setMessages((prev) => prev.filter((m) => m.id !== messageId));
      fetchConversations();
    } catch (err) {
      alert("Failed to delete message");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <BackButton fallbackPath="/marketplace" />
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-emerald-600" />
          <span>Buyer & Farmer Direct Messaging</span>
        </h1>
        <p className="text-xs text-slate-500">Private, 0-commission direct chat & Instagram-style in-app voice calling between verified users.</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[500px]">
        {/* Left: Conversations List */}
        <div className="md:col-span-4 border-r border-slate-200 p-4 space-y-3 bg-slate-50/50">
          <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Conversations</h3>
          
          {loading ? (
            <p className="text-xs text-slate-400">Loading chats...</p>
          ) : conversations.length === 0 ? (
            <p className="text-xs text-slate-400 italic">No previous messages.</p>
          ) : (
            <div className="space-y-1">
              {conversations.map((c) => (
                <button
                  key={c.partner.id}
                  onClick={() => setActivePartner(c.partner)}
                  className={`w-full text-left p-3 rounded-2xl transition flex items-center gap-3 ${
                    activePartner?.id === c.partner.id ? 'bg-emerald-600 text-white font-bold' : 'hover:bg-slate-100 text-slate-800'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-200 text-slate-800 font-bold flex items-center justify-center shrink-0">
                    {c.partner.avatar ? (
                      <img src={c.partner.avatar} alt={c.partner.name} className="w-full h-full object-cover rounded-xl" />
                    ) : (
                      c.partner.name.charAt(0)
                    )}
                  </div>
                  <div className="overflow-hidden flex-1">
                    <span className="text-xs font-bold block truncate">{c.partner.name}</span>
                    <span className={`text-[11px] block truncate ${activePartner?.id === c.partner.id ? 'text-emerald-100' : 'text-slate-500'}`}>
                      {c.lastMessage}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Active Chat Window */}
        <div className="md:col-span-8 flex flex-col justify-between">
          {activePartner ? (
            <>
              {/* Partner Bar with Call Option */}
              <div className="p-4 border-b border-slate-200 bg-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-bold flex items-center justify-center overflow-hidden shadow-sm">
                    {activePartner.avatar ? (
                      <img src={activePartner.avatar} alt={activePartner.name} className="w-full h-full object-cover" />
                    ) : (
                      activePartner.name.charAt(0)
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1">
                      <span>{activePartner.name}</span>
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    </h3>
                    <span className="text-[11px] text-slate-500">
                      {activePartner.district ? `${activePartner.district}, Tamil Nadu` : 'Verified Farm2Buyer Member'}
                    </span>
                  </div>
                </div>

                {/* In-App Voice Call Button */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleStartInAppCall}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-2xl text-xs font-bold transition flex items-center gap-2 shadow-md transform hover:scale-105"
                  >
                    <PhoneCall className="w-4 h-4 text-amber-300" />
                    <span>In-App Voice Call</span>
                  </button>
                </div>
              </div>

              {/* Messages History with Styled Call Log Badges & Delete Option */}
              <div className="p-4 space-y-3 overflow-y-auto max-h-[380px] flex-1 bg-slate-50/30">
                {messages.length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-8">Start the conversation with {activePartner.name}!</p>
                ) : (
                  messages.map((m) => {
                    const isMe = m.senderId === user?.id;
                    const isCallLog = m.text?.startsWith('📞');
                    const isMissedCall = isCallLog && m.text?.includes('Missed');

                    return (
                      <div key={m.id} className={`flex group ${isMe ? 'justify-end' : 'justify-start'}`}>
                        <div className="flex items-end gap-1.5 max-w-xs sm:max-w-md">
                          {/* Delete Message Button */}
                          {isMe && (
                            <button
                              onClick={() => handleDeleteMessage(m.id)}
                              className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition"
                              title="Delete message"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}

                          {isCallLog ? (
                            /* Special Call Log Pill Badge */
                            <div className={`px-3 py-1.5 rounded-full text-xs font-bold border flex items-center gap-1.5 shadow-sm ${
                              isMissedCall 
                                ? 'bg-rose-50 text-rose-700 border-rose-200' 
                                : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            }`}>
                              {isMissedCall ? <PhoneMissed className="w-4 h-4 text-rose-600" /> : <PhoneCall className="w-4 h-4 text-emerald-600" />}
                              <span>{m.text}</span>
                              <span className="text-[10px] text-slate-400 font-normal font-mono ml-1">
                                {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                          ) : (
                            /* Standard Chat Message */
                            <div className={`px-4 py-2.5 rounded-2xl text-xs space-y-1 shadow-sm ${
                              isMe ? 'bg-emerald-600 text-white font-medium rounded-br-none' : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'
                            }`}>
                              <p className="whitespace-pre-wrap leading-relaxed">{m.text}</p>
                              <span className={`text-[10px] block text-right font-mono ${isMe ? 'text-emerald-200' : 'text-slate-400'}`}>
                                {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Input Form */}
              <form onSubmit={handleSend} className="p-3 border-t border-slate-200 bg-white flex gap-2">
                <input
                  type="text"
                  placeholder="Type message..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="flex-1 bg-slate-100 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:bg-white focus:outline-none"
                />
                <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-2xl shadow transition">
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="p-12 text-center text-slate-400 text-sm">Select a conversation to start chatting.</div>
          )}
        </div>
      </div>

      {/* In-App Voice Call Screen Overlay */}
      {callState !== 'IDLE' && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl max-w-sm w-full p-8 text-center text-white space-y-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-emerald-500/10 blur-3xl rounded-full pointer-events-none" />

            <div className="space-y-1 relative z-10">
              <span className="text-[11px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
                {callState === 'CALLING' && 'Outbound Voice Call'}
                {callState === 'INCOMING' && 'Incoming Voice Call'}
                {callState === 'CONNECTED' && 'Live In-App Audio Call'}
              </span>
            </div>

            <div className="relative z-10 my-4 flex items-center justify-center">
              <div className="relative">
                <div className={`absolute -inset-4 rounded-full bg-emerald-500/20 ${callState === 'CALLING' || callState === 'INCOMING' ? 'animate-ping' : ''}`} />
                <div className="w-28 h-28 rounded-full border-4 border-emerald-400 overflow-hidden bg-slate-800 flex items-center justify-center shadow-2xl relative">
                  {(callState === 'INCOMING' ? incomingCaller?.avatar : activePartner?.avatar) ? (
                    <img
                      src={callState === 'INCOMING' ? incomingCaller?.avatar : activePartner?.avatar}
                      alt="Avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-4xl font-black text-amber-400">
                      {(callState === 'INCOMING' ? incomingCaller?.name : activePartner?.name)?.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-1 relative z-10">
              <h2 className="text-2xl font-black tracking-tight">
                {callState === 'INCOMING' ? incomingCaller?.name : activePartner?.name}
              </h2>
              {callState === 'CALLING' && <p className="text-xs text-slate-400 animate-pulse">Ringing in app...</p>}
              {callState === 'INCOMING' && <p className="text-xs text-emerald-400 animate-pulse font-bold">Incoming Call...</p>}
              {callState === 'CONNECTED' && (
                <div className="flex items-center justify-center gap-2 text-emerald-400 font-mono font-bold text-sm">
                  <Volume2 className="w-4 h-4 animate-bounce text-emerald-400" />
                  <span>{formatTimer(callDuration)}</span>
                </div>
              )}
            </div>

            <div className="relative z-10 flex items-center justify-center gap-6 pt-4">
              {callState === 'INCOMING' ? (
                <>
                  <button
                    onClick={handleDeclineCall}
                    className="w-14 h-14 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center shadow-lg transition transform hover:scale-110"
                    title="Decline Call"
                  >
                    <PhoneOff className="w-6 h-6" />
                  </button>

                  <button
                    onClick={handleAcceptCall}
                    className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-lg transition transform hover:scale-110"
                    title="Accept Call"
                  >
                    <PhoneCall className="w-6 h-6" />
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={toggleMute}
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-white transition ${
                      isMuted ? 'bg-amber-600' : 'bg-slate-800 hover:bg-slate-700 border border-slate-700'
                    }`}
                    title={isMuted ? 'Unmute Mic' : 'Mute Mic'}
                  >
                    {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  </button>

                  <button
                    onClick={handleEndCall}
                    className="w-14 h-14 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center shadow-lg transition transform hover:scale-110"
                    title="End Call"
                  >
                    <PhoneOff className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import { Server, Socket } from 'socket.io';
import prisma from '../config/db';

export function setupSocketServer(io: Server) {
  // Map of active logged-in users: userId -> socketId
  const activeUsers = new Map<string, string>();

  io.on('connection', (socket: Socket) => {
    // User registration on connect
    socket.on('register_user', (userId: string) => {
      if (userId) {
        activeUsers.set(userId, socket.id);
      }
    });

    // Real-time Chat Messaging
    socket.on('send_private_message', async (data: {
      senderId: string;
      receiverId: string;
      text: string;
      listingId?: string;
    }) => {
      try {
        const message = await prisma.message.create({
          data: {
            senderId: data.senderId,
            receiverId: data.receiverId,
            listingId: data.listingId || undefined,
            text: data.text
          },
          include: {
            sender: { select: { id: true, name: true, avatar: true } },
            receiver: { select: { id: true, name: true, avatar: true } }
          }
        });

        const receiverSocketId = activeUsers.get(data.receiverId);
        if (receiverSocketId) {
          io.to(receiverSocketId).emit('new_message', message);
        }

        socket.emit('message_sent', message);
      } catch (err) {
        console.error('Socket error sending message:', err);
      }
    });

    // WebRTC Audio Calling Signaling
    socket.on('call_user', (data: {
      callerId: string;
      callerName: string;
      callerAvatar?: string;
      receiverId: string;
      offer?: any;
    }) => {
      const receiverSocketId = activeUsers.get(data.receiverId);
      if (receiverSocketId) {
        io.to(receiverSocketId).emit('incoming_call', {
          callerId: data.callerId,
          callerName: data.callerName,
          callerAvatar: data.callerAvatar,
          offer: data.offer
        });
      } else {
        socket.emit('call_unavailable', { message: 'User is currently offline' });
      }
    });

    socket.on('answer_call', (data: { to: string; answer?: any }) => {
      const callerSocketId = activeUsers.get(data.to);
      if (callerSocketId) {
        io.to(callerSocketId).emit('call_accepted', { answer: data.answer });
      }
    });

    socket.on('ice_candidate', (data: { to: string; candidate: any }) => {
      const targetSocketId = activeUsers.get(data.to);
      if (targetSocketId) {
        io.to(targetSocketId).emit('ice_candidate', { candidate: data.candidate });
      }
    });

    socket.on('reject_call', (data: { to: string }) => {
      const callerSocketId = activeUsers.get(data.to);
      if (callerSocketId) {
        io.to(callerSocketId).emit('call_rejected');
      }
    });

    socket.on('end_call', (data: { to: string }) => {
      const targetSocketId = activeUsers.get(data.to);
      if (targetSocketId) {
        io.to(targetSocketId).emit('call_ended');
      }
    });

    // Cleanup on disconnect
    socket.on('disconnect', () => {
      for (const [userId, sId] of activeUsers.entries()) {
        if (sId === socket.id) {
          activeUsers.delete(userId);
          break;
        }
      }
    });
  });
}

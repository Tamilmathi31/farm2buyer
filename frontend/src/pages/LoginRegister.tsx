import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Sprout, ShieldCheck, User, Phone, Lock, Mail, MapPin } from 'lucide-react';
import { BackButton } from '../components/BackButton';

export const LoginRegister: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const { lang, t } = useLanguage();

  const [isRegistering, setIsRegistering] = useState(searchParams.get('register') === 'true');
  const [role, setRole] = useState<'FARMER' | 'BUYER' | 'ADMIN'>('FARMER');

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState('Erode');
  const [farmName, setFarmName] = useState('');
  const [avatar, setAvatar] = useState('');
  const [bio, setBio] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleMode = () => {
    setIsRegistering(!isRegistering);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegistering) {
        try {
          await register({ email: email.trim(), password, name: name.trim(), phone: phone.trim(), role, district, farmName, avatar, bio });
        } catch (regErr: any) {
          const serverMsg = regErr.response?.data?.message || '';
          if (serverMsg.toLowerCase().includes('already exists')) {
            // Attempt auto-login if account already exists
            try {
              await login(phone.trim() || email.trim(), password);
            } catch (loginErr: any) {
              setIsRegistering(false);
              setEmail(phone.trim() || email.trim());
              setError("An account with this phone/email already exists. Please enter your password to log in.");
              return;
            }
          } else {
            throw regErr;
          }
        }
      } else {
        await login(email.trim() || phone.trim(), password);
      }
      navigate('/dashboard');
    } catch (err: any) {
      console.error("Auth error:", err);
      const serverMessage = err.response?.data?.message;
      if (serverMessage) {
        setError(serverMessage);
      } else {
        setError("Unable to connect to Farm2Buyer server. Please check if the server is running.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-8 px-4 space-y-4">
      <BackButton fallbackPath="/" />
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
            <Sprout className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">
            {isRegistering ? (lang === 'ta' ? 'புதிய கணக்கு தொடங்குக' : 'Create Farm2Buyer Account') : t.login}
          </h2>
          <p className="text-xs text-slate-500">
            {lang === 'ta' ? 'தமிழ்நாடு விவசாயி, வாங்குபவர் & நிர்வாகி போர்ட்டல்' : 'Tamil Nadu Farmer, Buyer & Admin Portal'}
          </p>
        </div>

        {error && (
          <div className="bg-rose-50 text-rose-700 text-xs font-semibold p-3.5 rounded-xl border border-rose-200 flex items-start gap-2 shadow-sm">
            <span>⚠️ {error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegistering ? (
            <>
              {/* Role Selection Tabs (Farmers and Buyers only) */}
              <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 rounded-2xl text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setRole('FARMER')}
                  className={`py-2 rounded-xl transition ${role === 'FARMER' ? 'bg-emerald-600 text-white shadow' : 'text-slate-600'}`}
                >
                  🌾 Farmer
                </button>
                <button
                  type="button"
                  onClick={() => setRole('BUYER')}
                  className={`py-2 rounded-xl transition ${role === 'BUYER' ? 'bg-emerald-600 text-white shadow' : 'text-slate-600'}`}
                >
                  🛒 Buyer
                </button>
              </div>

              {/* Profile Photo Uploader */}
              <div className="text-center space-y-2">
                <label className="text-xs font-bold text-slate-700 block">Profile Photo (Upload from Device)</label>
                <div className="flex items-center justify-center gap-3">
                  <div className="w-16 h-16 rounded-full bg-slate-100 border-2 border-emerald-500 overflow-hidden flex items-center justify-center shadow-inner">
                    {avatar ? (
                      <img src={avatar} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-8 h-8 text-slate-400" />
                    )}
                  </div>
                  <label className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold px-3 py-2 rounded-xl cursor-pointer transition">
                    Upload Photo
                    <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
                  </label>
                  {avatar && (
                    <button
                      type="button"
                      onClick={() => setAvatar('')}
                      className="text-xs text-rose-600 font-semibold hover:underline"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Muthusamy K"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              {role === 'FARMER' && (
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Farm Name</label>
                  <input
                    type="text"
                    placeholder="Muthusamy Kangayam Farm"
                    value={farmName}
                    onChange={(e) => setFarmName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">About Bio & Details</label>
                <textarea
                  rows={3}
                  placeholder="Write your experience, farm background, location, or buying preferences..."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </>
          ) : null}

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              {isRegistering ? "Email Address (Optional)" : "Email / Phone *"}
            </label>
            <input
              type="text"
              required={!isRegistering}
              placeholder={isRegistering ? "muthusamy@farm2buyer.tn (optional)" : "Email or Phone number"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Password *</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-3 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-2xl text-sm shadow-md transition"
          >
            {loading ? 'Processing...' : isRegistering ? `Register as ${role.charAt(0) + role.slice(1).toLowerCase()}` : t.login}
          </button>
        </form>

        {/* Toggle Mode Footer */}
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={toggleMode}
            className="text-xs font-semibold text-emerald-700 hover:underline"
          >
            {isRegistering ? 'Already have an account? Login here' : "Don't have an account? Register as Farmer/Buyer"}
          </button>
        </div>
      </div>
    </div>
  );
};

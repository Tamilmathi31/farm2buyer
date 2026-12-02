import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { 
  Sprout, Search, ShieldCheck, Heart, MessageSquare, 
  User as UserIcon, LogOut, PlusCircle, LayoutDashboard, Globe, Bell, PhoneMissed, CheckCircle
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { t, lang, toggleLanguage } = useLanguage();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  // Notifications State
  const [notifications, setNotifications] = useState<any[]>([]);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);

  useEffect(() => {
    if (user) {
      api.get('/user/notifications')
        .then((res) => {
          setNotifications(res.data.notifications || []);
        })
        .catch((err) => console.error(err));
    }
  }, [user]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/marketplace?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleToggleNotifDropdown = async () => {
    const nextState = !showNotifDropdown;
    setShowNotifDropdown(nextState);
    if (nextState && unreadCount > 0) {
      try {
        await api.put('/user/notifications/read');
        setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      } catch (err) {
        console.error("Failed to mark notifications read:", err);
      }
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await api.put('/user/notifications/read');
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      {/* Top Banner */}
      <div className="bg-emerald-900 text-emerald-100 text-xs px-4 py-1.5 flex justify-between items-center font-medium">
        <div className="flex items-center gap-2">
          <span className="bg-emerald-600 text-white px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">USP</span>
          <span>{lang === 'ta' ? 'விலங்குகள் டிஜிட்டல் பாஸ்போர்ட் & ஸ்மார்ட் விலை ஒப்பீடு' : 'Verified Livestock Digital Passport & Smart Price Estimator'}</span>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleLanguage}
            className="flex items-center gap-1 bg-emerald-800 hover:bg-emerald-700 text-white px-2 py-0.5 rounded text-xs transition"
          >
            <Globe className="w-3 h-3" />
            <span>{t.languageToggle}</span>
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to={user ? "/dashboard" : "/"} className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-md">
            <Sprout className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-1">
              Farm2<span className="text-emerald-600">Buyer</span>
            </span>
            <span className="block text-[10px] font-medium text-slate-500 uppercase tracking-widest leading-none">
              {lang === 'ta' ? 'Farm2Buyer' : 'Tamil Nadu Marketplace'}
            </span>
          </div>
        </Link>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 max-w-lg relative hidden md:block">
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-100 border border-slate-200 rounded-full py-2 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
          />
          <button type="submit" className="absolute right-3 top-2.5 text-slate-400 hover:text-emerald-600">
            <Search className="w-4 h-4" />
          </button>
        </form>

        {/* Nav Actions */}
        <div className="flex items-center gap-2">
          <Link to="/marketplace" className="text-sm font-semibold text-slate-700 hover:text-emerald-600 px-2.5 py-1.5 rounded-lg hover:bg-slate-50">
            {t.exploreBtn}
          </Link>

          <Link to="/how-it-works" className="text-sm font-medium text-slate-600 hover:text-emerald-600 px-2.5 py-1.5 rounded-lg hover:bg-slate-50 hidden lg:block">
            {lang === 'ta' ? 'எப்படி செயல்படுகிறது' : 'How It Works'}
          </Link>

          <Link to="/sell" className="text-sm font-medium text-slate-600 hover:text-emerald-600 px-2.5 py-1.5 rounded-lg hover:bg-slate-50 hidden lg:block">
            {lang === 'ta' ? 'விவசாயிகளுக்கு' : 'For Farmers'}
          </Link>

          <Link to="/buy" className="text-sm font-medium text-slate-600 hover:text-emerald-600 px-2.5 py-1.5 rounded-lg hover:bg-slate-50 hidden lg:block">
            {lang === 'ta' ? 'வாங்குபவர்களுக்கு' : 'For Buyers'}
          </Link>

          <Link to="/about" className="text-sm font-medium text-slate-600 hover:text-emerald-600 px-2.5 py-1.5 rounded-lg hover:bg-slate-50 hidden lg:block">
            {lang === 'ta' ? 'எங்களைப் பற்றி' : 'About'}
          </Link>

          {user ? (
            <div className="flex items-center gap-2 relative">
              {user.role === 'FARMER' && (
                <Link to="/add-listing" className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition">
                  <PlusCircle className="w-4 h-4" />
                  <span>{t.sellBtn}</span>
                </Link>
              )}

              <Link to={user.role === 'ADMIN' ? '/admin' : user.role === 'FARMER' ? '/farmer-dashboard' : '/buyer-dashboard'} 
                className="flex items-center gap-2 p-1 text-slate-700 hover:bg-slate-100 rounded-xl transition" title="Dashboard">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-emerald-500 bg-emerald-100 flex items-center justify-center text-xs font-bold text-emerald-800 shadow-sm">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  ) : (
                    <span>{user.name?.charAt(0).toUpperCase()}</span>
                  )}
                </div>
                <span className="text-xs font-bold hidden sm:inline">{user.name.split(' ')[0]}</span>
              </Link>

              {/* Notification Bell Dropdown */}
              <div className="relative">
                <button
                  onClick={handleToggleNotifDropdown}
                  className="p-2 text-slate-600 hover:text-emerald-600 hover:bg-slate-100 rounded-lg relative"
                  title="Notifications"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full animate-ping" />
                  )}
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full" />
                  )}
                </button>

                {showNotifDropdown && (
                  <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl p-3 z-50 space-y-2">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <span className="font-extrabold text-slate-900 text-xs">Notifications</span>
                      <div className="flex items-center gap-2">
                        {unreadCount > 0 && (
                          <button
                            onClick={handleMarkAllRead}
                            className="text-[10px] text-emerald-700 font-bold hover:underline"
                          >
                            Mark All Read
                          </button>
                        )}
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                          {notifications.length} Total
                        </span>
                      </div>
                    </div>

                    <div className="max-h-64 overflow-y-auto space-y-1.5 text-xs">
                      {notifications.length === 0 ? (
                        <p className="text-slate-400 text-center py-4 italic">No new notifications</p>
                      ) : (
                        notifications.map((n) => (
                          <div
                            key={n.id}
                            onClick={() => {
                              setShowNotifDropdown(false);
                              if (n.link) navigate(n.link);
                            }}
                            className={`p-2.5 rounded-xl cursor-pointer transition border ${
                              n.title?.includes('Missed') ? 'bg-rose-50 border-rose-100 hover:bg-rose-100' : 'bg-slate-50 border-slate-100 hover:bg-slate-100'
                            }`}
                          >
                            <div className="flex items-center gap-1.5 font-bold text-slate-900">
                              {n.title?.includes('Missed') && <PhoneMissed className="w-3.5 h-3.5 text-rose-600" />}
                              <span>{n.title}</span>
                            </div>
                            <p className="text-[11px] text-slate-600 mt-0.5">{n.message}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              <Link to="/messages" className="p-2 text-slate-600 hover:text-emerald-600 hover:bg-slate-100 rounded-lg relative" title="Messages">
                <MessageSquare className="w-5 h-5" />
              </Link>

              <Link to="/wishlist" className="p-2 text-slate-600 hover:text-emerald-600 hover:bg-slate-100 rounded-lg" title="Wishlist">
                <Heart className="w-5 h-5" />
              </Link>

              <button onClick={handleLogout} className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg" title="Logout">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="text-sm font-semibold text-slate-700 hover:text-emerald-600 px-3 py-2 rounded-lg">
                {t.login}
              </Link>
              <Link to="/login?register=true" className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2 rounded-xl shadow-sm transition">
                {t.register}
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

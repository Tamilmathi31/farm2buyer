import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BackButton } from '../components/BackButton';
import { Search, Heart, MessageSquare, ShieldCheck } from 'lucide-react';

export const BuyerDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <BackButton fallbackPath="/marketplace" />
      <div className="bg-gradient-to-r from-emerald-900 to-slate-900 text-white p-8 rounded-3xl shadow-xl flex items-start gap-5">
        <div className="w-16 h-16 rounded-full border-2 border-amber-400 overflow-hidden flex-shrink-0 bg-slate-800 flex items-center justify-center shadow-lg">
          {user?.avatar ? (
            <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
          ) : (
            <span className="text-xl font-black text-amber-400">{user?.name?.charAt(0).toUpperCase()}</span>
          )}
        </div>
        <div className="space-y-1.5">
          <span className="bg-amber-400 text-slate-950 text-xs font-black px-2.5 py-0.5 rounded-full uppercase">Buyer Portal</span>
          <h1 className="text-3xl font-extrabold">Welcome, {user?.name}!</h1>
          {user?.bio && (
            <p className="text-emerald-100 text-xs italic bg-slate-950/40 p-2 rounded-xl border border-slate-700/50 max-w-xl">
              "{user.bio}"
            </p>
          )}
          <p className="text-emerald-200 text-sm">Explore verified cattle with Digital Passports, Trust Scores & direct farmer contact.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/marketplace" className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-emerald-500 shadow-sm transition space-y-2">
          <Search className="w-6 h-6 text-emerald-600" />
          <h3 className="font-bold text-slate-900 text-base">Browse Marketplace</h3>
          <p className="text-xs text-slate-500">Filter cows, goats, tractors & fodder by district.</p>
        </Link>

        <Link to="/wishlist" className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-emerald-500 shadow-sm transition space-y-2">
          <Heart className="w-6 h-6 text-rose-500" />
          <h3 className="font-bold text-slate-900 text-base">Saved Wishlist</h3>
          <p className="text-xs text-slate-500">View saved livestock & compare Smart Prices.</p>
        </Link>

        <Link to="/messages" className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-emerald-500 shadow-sm transition space-y-2">
          <MessageSquare className="w-6 h-6 text-blue-600" />
          <h3 className="font-bold text-slate-900 text-base">My Farmer Chats</h3>
          <p className="text-xs text-slate-500">Private messaging with verified livestock owners.</p>
        </Link>
      </div>
    </div>
  );
};

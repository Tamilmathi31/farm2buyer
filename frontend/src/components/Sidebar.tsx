import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { 
  LayoutDashboard, User, BookOpen, Layers, 
  MessageSquare, Heart, ShieldCheck, 
  LogOut, ChevronDown, ChevronRight, Menu
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, setCollapsed }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // State for collapsible menu categories
  const [profileOpen, setProfileOpen] = useState(true);
  const [servicesOpen, setServicesOpen] = useState(true);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside 
      className={`${
        collapsed ? 'w-20' : 'w-64'
      } bg-[#0b1329] text-slate-300 min-h-screen flex flex-col transition-all duration-300 border-r border-slate-800 shrink-0 sticky top-0 h-screen overflow-y-auto z-40`}
    >
      {/* Sidebar Header */}
      <div className="p-4 flex items-center justify-between border-b border-slate-800/80">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-bold shadow-md shadow-emerald-900/50">
              🌾
            </div>
            <div>
              <h1 className="text-base font-extrabold text-white tracking-tight leading-tight">
                Farm2<span className="text-emerald-500">Buyer</span>
              </h1>
              <p className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">Portal Navigation</p>
            </div>
          </div>
        )}

        <button 
          onClick={() => setCollapsed(!collapsed)} 
          className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition mx-auto"
          title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation List */}
      <div className="flex-1 py-4 px-3 space-y-1.5 text-sm font-medium">
        
        {/* Main Dashboard */}
        <Link
          to="/dashboard"
          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition ${
            isActive('/dashboard') || isActive('/') 
              ? 'bg-blue-600/20 text-blue-400 border-l-4 border-blue-500 font-semibold' 
              : 'hover:bg-slate-800/60 hover:text-white text-slate-300'
          }`}
        >
          <LayoutDashboard className="w-5 h-5 shrink-0 text-blue-400" />
          {!collapsed && <span>Dashboard</span>}
        </Link>

        {/* Profile Menu (Dropdown Style) */}
        <div>
          <button
            onClick={() => !collapsed && setProfileOpen(!profileOpen)}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition ${
              isActive(`/farmer/${user.id}`) || isActive('/farmer-dashboard') || isActive('/buyer-dashboard')
                ? 'bg-slate-800 text-white font-semibold'
                : 'hover:bg-slate-800/60 text-slate-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 shrink-0 text-slate-400" />
              {!collapsed && <span>Profile</span>}
            </div>
            {!collapsed && (
              profileOpen ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {!collapsed && profileOpen && (
            <div className="ml-9 mt-1 space-y-1 pl-2 border-l border-slate-700/50 text-xs">
              <Link
                to={user.role === 'FARMER' ? '/farmer-dashboard' : '/buyer-dashboard'}
                className={`block py-2 px-3 rounded-lg transition ${
                  isActive('/farmer-dashboard') || isActive('/buyer-dashboard')
                    ? 'text-blue-400 font-bold bg-blue-900/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                My Account Profile
              </Link>
              <Link
                to={`/farmer/${user.id}`}
                className={`block py-2 px-3 rounded-lg transition ${
                  isActive(`/farmer/${user.id}`)
                    ? 'text-blue-400 font-bold bg-blue-900/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                Public Bio Profile
              </Link>
            </div>
          )}
        </div>

        {/* Marketplace */}
        <Link
          to="/marketplace"
          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition ${
            isActive('/marketplace')
              ? 'bg-blue-600/20 text-blue-400 border-l-4 border-blue-500 font-semibold'
              : 'hover:bg-slate-800/60 text-slate-300'
          }`}
        >
          <Layers className="w-5 h-5 shrink-0 text-emerald-400" />
          {!collapsed && <span>Marketplace</span>}
        </Link>

        {/* Services / Listings */}
        <div>
          <button
            onClick={() => !collapsed && setServicesOpen(!servicesOpen)}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition ${
              isActive('/my-listings') || isActive('/add-listing')
                ? 'bg-slate-800 text-white font-semibold'
                : 'hover:bg-slate-800/60 text-slate-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5 shrink-0 text-amber-400" />
              {!collapsed && <span>Services</span>}
            </div>
            {!collapsed && (
              servicesOpen ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {!collapsed && servicesOpen && (
            <div className="ml-9 mt-1 space-y-1 pl-2 border-l border-slate-700/50 text-xs">
              <Link
                to="/my-listings"
                className={`block py-2 px-3 rounded-lg transition ${
                  isActive('/my-listings')
                    ? 'text-blue-400 font-bold bg-blue-900/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                My Listings
              </Link>
              {user.role === 'FARMER' && (
                <Link
                  to="/add-listing"
                  className={`block py-2 px-3 rounded-lg transition ${
                    isActive('/add-listing')
                      ? 'text-blue-400 font-bold bg-blue-900/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                  }`}
                >
                  + Add Listing
                </Link>
              )}
              <Link
                to="/passport/1"
                className={`block py-2 px-3 rounded-lg transition ${
                  isActive('/passport/1')
                    ? 'text-blue-400 font-bold bg-blue-900/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                Digital Passports
              </Link>
            </div>
          )}
        </div>

        {/* Direct Chat / Messages */}
        <Link
          to="/messages"
          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition ${
            isActive('/messages') || isActive('/chat')
              ? 'bg-blue-600/20 text-blue-400 border-l-4 border-blue-500 font-semibold'
              : 'hover:bg-slate-800/60 text-slate-300'
          }`}
        >
          <MessageSquare className="w-5 h-5 shrink-0 text-cyan-400" />
          {!collapsed && <span>Help Desk / Chat</span>}
        </Link>

        {/* Wishlist */}
        <Link
          to="/wishlist"
          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition ${
            isActive('/wishlist')
              ? 'bg-blue-600/20 text-blue-400 border-l-4 border-blue-500 font-semibold'
              : 'hover:bg-slate-800/60 text-slate-300'
          }`}
        >
          <Heart className="w-5 h-5 shrink-0 text-rose-400" />
          {!collapsed && <span>Saved Wishlist</span>}
        </Link>

        {/* Admin Dashboard if Admin */}
        {user.role === 'ADMIN' && (
          <Link
            to="/admin"
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition ${
              isActive('/admin')
                ? 'bg-purple-600/20 text-purple-400 border-l-4 border-purple-500 font-semibold'
                : 'hover:bg-slate-800/60 text-slate-300'
            }`}
          >
            <ShieldCheck className="w-5 h-5 shrink-0 text-purple-400" />
            {!collapsed && <span>Admin Portal</span>}
          </Link>
        )}

      </div>

      {/* User Info Footer in Sidebar */}
      <div className="p-3 border-t border-slate-800 bg-[#070d1c]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full overflow-hidden border border-emerald-500 bg-emerald-100 flex items-center justify-center text-xs font-bold text-emerald-800 shrink-0">
            {user.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <span>{user.name?.charAt(0).toUpperCase()}</span>
            )}
          </div>

          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">{user.name}</p>
              <p className="text-[10px] text-slate-400 truncate">{user.role || 'USER'} • {user.district || 'Tamil Nadu'}</p>
            </div>
          )}

          {!collapsed && (
            <button
              onClick={handleLogout}
              className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};

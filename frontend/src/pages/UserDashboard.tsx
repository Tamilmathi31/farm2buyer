import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import api from '../services/api';
import { ListingCard, ListingCardProps } from '../components/ListingCard';
import { BackButton } from '../components/BackButton';
import { 
  PlusCircle, List, Award, MessageSquare, ShieldCheck, 
  Search, Heart, Star, Sparkles, MapPin, ChevronRight, User as UserIcon, 
  Edit, CheckCircle, X, Camera
} from 'lucide-react';

export const UserDashboard: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const { lang } = useLanguage();
  const [myListings, setMyListings] = useState<any[]>([]);
  const [recentListings, setRecentListings] = useState<ListingCardProps[]>([]);
  const [loading, setLoading] = useState(true);

  // Edit Bio & Profile Modal State
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [editDistrict, setEditDistrict] = useState(user?.district || 'Erode');
  const [editVillage, setEditVillage] = useState(user?.village || 'Perundurai');
  const [editAvatar, setEditAvatar] = useState(user?.avatar || '');
  const [editBio, setEditBio] = useState(user?.bio || '');
  const [editFarmName, setEditFarmName] = useState(user?.farmerProfile?.farmName || '');
  const [editExperienceYears, setEditExperienceYears] = useState(user?.farmerProfile?.experienceYears || 5);
  const [editTotalLandAcres, setEditTotalLandAcres] = useState(user?.farmerProfile?.totalLandAcres || 2.5);
  const [savingProfile, setSavingProfile] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    if (user) {
      setEditName(user.name || '');
      setEditPhone(user.phone || '');
      setEditDistrict(user.district || 'Erode');
      setEditVillage(user.village || 'Perundurai');
      setEditAvatar(user.avatar || '');
      setEditBio(user.bio || '');
      setEditFarmName(user.farmerProfile?.farmName || '');
      setEditExperienceYears(user.farmerProfile?.experienceYears || 5);
      setEditTotalLandAcres(user.farmerProfile?.totalLandAcres || 2.5);
    }
  }, [user]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [allListRes] = await Promise.all([
          api.get('/listings')
        ]);
        const allListings = allListRes.data.listings || [];
        setRecentListings(allListings.slice(0, 6));
        if (user) {
          setMyListings(allListings.filter((l: any) => l.farmerId === user.id));
        }
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setSaveError('');
    try {
      await updateProfile({
        name: editName,
        phone: editPhone,
        district: editDistrict,
        village: editVillage,
        avatar: editAvatar,
        bio: editBio,
        farmName: editFarmName,
        experienceYears: editExperienceYears,
        totalLandAcres: editTotalLandAcres
      });
      setSaveSuccess(true);
      setTimeout(() => {
        setSaveSuccess(false);
        setIsEditingProfile(false);
      }, 1200);
    } catch (err: any) {
      setSaveError(err.response?.data?.message || "Failed to update profile bio");
    } finally {
      setSavingProfile(false);
    }
  };

  const isFarmer = user?.role === 'FARMER';
  const isAdmin = user?.role === 'ADMIN';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Back Button */}
      <BackButton fallbackPath="/marketplace" />

      {/* Top Header Breadcrumb & Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>Dashboard</span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
              Live Portal
            </span>
          </h1>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Home / Dashboard / <span className="text-slate-800 font-bold">{user?.name}</span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsEditingProfile(true)}
            className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-sm font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 transition"
          >
            <Edit className="w-4 h-4 text-emerald-600" />
            <span>Edit Profile & Bio</span>
          </button>
          {isFarmer && (
            <Link
              to="/add-listing"
              className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-md font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 transition"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add Listing</span>
            </Link>
          )}
        </div>
      </div>

      {/* Main Dashboard Hero Card - Modern Split Layout */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Profile & Info Left Column */}
          <div className="lg:col-span-4 flex flex-col items-center text-center p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 space-y-4">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-4 border-emerald-400 overflow-hidden shadow-2xl bg-slate-800 flex items-center justify-center">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-3xl font-black text-emerald-400">{user?.name?.charAt(0).toUpperCase()}</span>
              )}
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-white tracking-wide">{user?.name}</h2>
              <p className="text-xs text-slate-300 font-mono mt-0.5">ID: TN-PASSPORT-#{user?.id ? user.id.slice(-6).toUpperCase() : '2026'}</p>
            </div>

            <div className="flex items-center gap-2 flex-wrap justify-center">
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                {isFarmer ? '🌾 Farmer Account' : isAdmin ? '🛡️ Admin Account' : '🛒 Buyer Account'}
              </span>
              <span className="bg-slate-800 text-slate-200 border border-slate-700 text-[11px] font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                <MapPin className="w-3 h-3 text-amber-400" />
                {user?.district || 'Tamil Nadu'}
              </span>
            </div>
          </div>

          {/* General Information Matrix Right Column */}
          <div className="lg:col-span-8 space-y-6">
            <div>
              <span className="text-xs font-extrabold tracking-widest text-emerald-400 uppercase">General Information Matrix</span>
              <h3 className="text-2xl font-black text-white mt-1">
                {lang === 'ta' ? `நல்வரவு, ${user?.name}!` : `Welcome back, ${user?.name}!`}
              </h3>
              <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
                {user?.bio ? `"${user.bio}"` : 'Track your livestock profiles, passport updates, verified listings, and direct messages in one synchronized place.'}
              </p>
            </div>

            {/* Information Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-slate-900/60 p-4 sm:p-5 rounded-2xl border border-slate-800/80 text-xs">
              <div>
                <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider">Phone / Contact</span>
                <span className="font-bold text-white mt-1 block">{user?.phone || 'Verified'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider">Location / Taluk</span>
                <span className="font-bold text-emerald-400 mt-1 block">{user?.village ? `${user.village}, ${user.district}` : user?.district || 'Tamil Nadu'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider">Verification Status</span>
                <span className="font-bold text-amber-400 mt-1 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  Verified Member
                </span>
              </div>
              {isFarmer && (
                <>
                  <div>
                    <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider">Farm Name</span>
                    <span className="font-bold text-white mt-1 block">{user?.farmerProfile?.farmName || 'Tamil Nadu Organic Farm'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider">Experience</span>
                    <span className="font-bold text-white mt-1 block">{user?.farmerProfile?.experienceYears || 5} Years</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] font-bold uppercase tracking-wider">Land Area</span>
                    <span className="font-bold text-white mt-1 block">{user?.farmerProfile?.totalLandAcres || 2.5} Acres</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Edit Bio & Profile Data Modal */}
      {isEditingProfile && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                  <Edit className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-lg">Edit Profile & Bio Data</h3>
                  <p className="text-xs text-slate-500">Update your experience, location, photo, and bio details.</p>
                </div>
              </div>
              <button 
                onClick={() => setIsEditingProfile(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {saveSuccess && (
              <div className="bg-emerald-50 text-emerald-800 text-xs font-bold p-3 rounded-xl border border-emerald-200 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Profile & Bio updated successfully!</span>
              </div>
            )}

            {saveError && (
              <div className="bg-rose-50 text-rose-700 text-xs font-bold p-3 rounded-xl border border-rose-200">
                ⚠️ {saveError}
              </div>
            )}

            <form onSubmit={handleSaveProfile} className="space-y-4">
              {/* Photo Upload */}
              <div className="text-center space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <label className="text-xs font-bold text-slate-700 block">Profile Photo</label>
                <div className="flex items-center justify-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-slate-200 border-2 border-emerald-500 overflow-hidden flex items-center justify-center shadow-inner">
                    {editAvatar ? (
                      <img src={editAvatar} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <UserIcon className="w-8 h-8 text-slate-400" />
                    )}
                  </div>
                  <label className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer transition flex items-center gap-1.5 shadow-sm">
                    <Camera className="w-4 h-4" />
                    <span>Upload New Photo</span>
                    <input type="file" accept="image/*" onChange={handleAvatarFileChange} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">District *</label>
                  <input
                    type="text"
                    required
                    value={editDistrict}
                    onChange={(e) => setEditDistrict(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Village / Taluk</label>
                  <input
                    type="text"
                    value={editVillage}
                    onChange={(e) => setEditVillage(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              {isFarmer && (
                <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100 space-y-3">
                  <span className="text-xs font-extrabold text-emerald-900 block">🌾 Farmer Farm Details</span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-3">
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">Farm Name</label>
                      <input
                        type="text"
                        value={editFarmName}
                        onChange={(e) => setEditFarmName(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">Farming Exp (Years)</label>
                      <input
                        type="number"
                        value={editExperienceYears}
                        onChange={(e) => setEditExperienceYears(Number(e.target.value))}
                        className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">Land (Acres)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={editTotalLandAcres}
                        onChange={(e) => setEditTotalLandAcres(Number(e.target.value))}
                        className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">About Bio & Details</label>
                <textarea
                  rows={3}
                  placeholder="Describe your farm background, cattle breeding experience, or trading preferences..."
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md transition"
                >
                  {savingProfile ? 'Saving Changes...' : 'Save Bio & Profile'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Metrics Row - Modern Glassmorphism Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-1 hover:border-emerald-500 transition">
          <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block">
            {isFarmer ? 'Active Listings' : 'Explore Items'}
          </span>
          <span className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">
            {isFarmer ? myListings.length : recentListings.length}
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-1 hover:border-emerald-500 transition">
          <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block">
            {isFarmer ? 'Digital Passports' : 'Saved Wishlist'}
          </span>
          <span className="text-2xl sm:text-3xl font-black text-emerald-600 font-mono">
            {isFarmer ? myListings.filter(l => l.animalId).length : 'Saved'}
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-1 hover:border-emerald-500 transition">
          <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block">
            {isFarmer ? 'Seller Rating' : 'Trust Verification'}
          </span>
          <span className="text-2xl sm:text-3xl font-black text-amber-500 font-mono flex items-center gap-1">
            <Star className="w-5 h-5 fill-amber-400" />
            {user?.farmerProfile?.rating || 4.9}
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-1 hover:border-emerald-500 transition">
          <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block">Commission</span>
          <span className="text-2xl sm:text-3xl font-black text-emerald-700 font-mono">₹0 (Free)</span>
        </div>
      </div>

      {/* Recent Marketplace Highlights */}
      <div className="space-y-6 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {lang === 'ta' ? 'அண்மைப் பதிவுகள்' : 'Recent Marketplace Activity'}
            </h2>
            <p className="text-xs text-slate-500">Fresh listings from verified farmers near you</p>
          </div>
          <Link to="/marketplace" className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1">
            <span>Explore All</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12 text-slate-400 text-sm">Loading dashboard feed...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentListings.map((item) => (
              <ListingCard key={item.id} listing={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};


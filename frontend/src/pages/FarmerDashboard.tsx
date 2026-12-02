import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { PlusCircle, List, Award, MessageSquare, ShieldCheck, TrendingUp, Star, Megaphone, Edit, CheckCircle, X, Camera, User as UserIcon } from 'lucide-react';

export const FarmerDashboard: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const [myListings, setMyListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [announcement, setAnnouncement] = useState<string | null>(null);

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
    const fetchMine = async () => {
      try {
        const res = await api.get('/listings');
        const mine = (res.data.listings || []).filter((l: any) => l.farmerId === user?.id);
        setMyListings(mine);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchMine();

    const activeNotice = localStorage.getItem('admin_announcement');
    if (activeNotice) {
      setAnnouncement(activeNotice);
    }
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Admin Announcement Banner (Reflected from Admin Changes) */}
      {announcement && (
        <div className="bg-amber-500 text-slate-950 p-4 rounded-2xl shadow-md border border-amber-400 flex items-start gap-3">
          <Megaphone className="w-6 h-6 text-slate-950 flex-shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-black text-xs uppercase tracking-wider bg-slate-950 text-amber-400 px-2 py-0.5 rounded-md">
              Official Admin Notice
            </span>
            <p className="text-xs font-bold mt-1 text-slate-950">
              {announcement}
            </p>
          </div>
        </div>
      )}

      {/* Farmer Welcome Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-900 text-white p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-5">
          <div className="w-20 h-20 rounded-full border-4 border-amber-400 overflow-hidden flex-shrink-0 bg-emerald-950 flex items-center justify-center shadow-lg">
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-2xl font-black text-amber-400">{user?.name?.charAt(0).toUpperCase()}</span>
            )}
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="bg-amber-400 text-emerald-950 text-xs font-black px-2.5 py-0.5 rounded-full uppercase">Farmer Portal</span>
              {user?.isVerified ? (
                <span className="bg-emerald-700/80 border border-emerald-500 text-emerald-100 text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  ✓ Govt Verified
                </span>
              ) : (
                <span className="bg-amber-500/30 border border-amber-400 text-amber-200 text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  ⏳ Verification Pending (Admin Review)
                </span>
              )}
            </div>
            <h1 className="text-3xl font-extrabold">Welcome back, {user?.name}!</h1>
            {user?.bio && (
              <p className="text-emerald-100 text-xs italic bg-emerald-950/40 p-2.5 rounded-xl border border-emerald-700/50 max-w-xl">
                "{user.bio}"
              </p>
            )}
            <p className="text-emerald-200 text-sm">Manage your Digital Animal Passports, listings, buyer messages & pricing.</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <button
            onClick={() => setIsEditingProfile(true)}
            className="w-full sm:w-auto bg-emerald-950/70 hover:bg-emerald-950 text-white font-bold text-xs px-5 py-3 rounded-2xl border border-emerald-600/60 shadow-md flex items-center justify-center gap-2 transition"
          >
            <Edit className="w-4 h-4 text-amber-400" />
            <span>Edit Bio & Profile</span>
          </button>

          <Link
            to="/add-listing"
            className="w-full sm:w-auto bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs px-5 py-3 rounded-2xl shadow-lg flex items-center justify-center gap-2 transition flex-shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add New Listing</span>
          </Link>
        </div>
      </div>

      {/* Edit Bio & Profile Modal */}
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

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Active Listings</span>
          <span className="text-3xl font-black text-slate-900 font-mono">{myListings.length}</span>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Digital Passports</span>
          <span className="text-3xl font-black text-emerald-600 font-mono">
            {myListings.filter(l => l.animalId).length}
          </span>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Seller Rating</span>
          <span className="text-3xl font-black text-amber-500 font-mono flex items-center gap-1">
            <Star className="w-6 h-6 fill-amber-400" />
            {user?.farmerProfile?.rating || 4.8}
          </span>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Commission Fees</span>
          <span className="text-3xl font-black text-emerald-700 font-mono">₹0 (Free)</span>
        </div>
      </div>

      {/* Navigation Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/my-listings" className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-emerald-500 shadow-sm transition space-y-2">
          <List className="w-6 h-6 text-emerald-600" />
          <h3 className="font-bold text-slate-900 text-base">Manage My Listings</h3>
          <p className="text-xs text-slate-500">Edit price, mark as sold, or remove active listings.</p>
        </Link>

        <Link to="/add-listing" className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-emerald-500 shadow-sm transition space-y-2">
          <Award className="w-6 h-6 text-amber-500" />
          <h3 className="font-bold text-slate-900 text-base">Create Digital Passport</h3>
          <p className="text-xs text-slate-500">Register new cattle/livestock with vaccination history.</p>
        </Link>

        <Link to="/messages" className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-emerald-500 shadow-sm transition space-y-2">
          <MessageSquare className="w-6 h-6 text-blue-600" />
          <h3 className="font-bold text-slate-900 text-base">Buyer Inquiry Chat</h3>
          <p className="text-xs text-slate-500">Reply directly to buyers interested in your listings.</p>
        </Link>
      </div>
    </div>
  );
};

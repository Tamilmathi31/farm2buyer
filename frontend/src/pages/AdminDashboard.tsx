import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { ShieldCheck, Users, List, Award, AlertTriangle, CheckCircle, Trash2, Star, Megaphone } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [announcementText, setAnnouncementText] = useState(() => localStorage.getItem('admin_announcement') || '');
  const [announcementSaved, setAnnouncementSaved] = useState(false);

  const fetchStats = async () => {
    try {
      const res = await api.get('/admin/stats');
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleVerifyFarmer = async (userId: string, currentStatus: boolean) => {
    try {
      await api.put(`/admin/verify-farmer/${userId}`, { isVerified: !currentStatus });
      fetchStats();
    } catch (err) {
      alert("Failed to update farmer verification");
    }
  };

  const handleToggleFeatureListing = async (listingId: string, currentFeatured: boolean) => {
    try {
      await api.put(`/admin/listing/${listingId}`, { isFeatured: !currentFeatured });
      fetchStats();
    } catch (err) {
      alert("Failed to update listing feature status");
    }
  };

  const handleDeleteListing = async (listingId: string) => {
    if (!window.confirm("Are you sure you want to remove this listing as Admin?")) return;
    try {
      await api.delete(`/admin/listing/${listingId}`);
      fetchStats();
    } catch (err) {
      alert("Failed to delete listing");
    }
  };

  const handleDeleteUser = async (userId: string, userName: string) => {
    if (!window.confirm(`Are you sure you want to permanently remove user "${userName}" from the platform?`)) return;
    try {
      await api.delete(`/admin/user/${userId}`);
      alert(`User ${userName} has been removed.`);
      fetchStats();
    } catch (err: any) {
      const msg = err.response?.data?.message || "Failed to remove user";
      alert(msg);
    }
  };

  const handleSaveAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('admin_announcement', announcementText);
    setAnnouncementSaved(true);
    setTimeout(() => setAnnouncementSaved(false), 3000);
  };

  const handleClearAnnouncement = () => {
    setAnnouncementText('');
    localStorage.removeItem('admin_announcement');
  };

  if (loading) return <div className="text-center py-20 text-slate-500 font-medium">Loading Admin Portal...</div>;

  const { stats, recentListings, recentUsers } = data || {};

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl flex items-center justify-between">
        <div>
          <span className="bg-amber-400 text-slate-950 text-xs font-black px-2.5 py-0.5 rounded-full uppercase">Admin Control Panel</span>
          <h1 className="text-3xl font-extrabold mt-1">Farm2Buyer Administration</h1>
          <p className="text-slate-400 text-xs mt-1">Monitor digital animal passports, approve listings, verify farmers & publish platform announcements.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-slate-400 block">Total Platform Users</span>
          <span className="text-2xl font-black text-slate-900 font-mono">{stats?.totalUsers || 0}</span>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-slate-400 block">Farmers (Verified)</span>
          <span className="text-2xl font-black text-emerald-700 font-mono">{stats?.totalFarmers || 0}</span>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-slate-400 block">Digital Passports</span>
          <span className="text-2xl font-black text-amber-500 font-mono">{stats?.totalAnimals || 0}</span>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-slate-400 block">Active Listings</span>
          <span className="text-2xl font-black text-blue-600 font-mono">{stats?.activeListings || 0}</span>
        </div>
      </div>

      {/* Admin Announcement Broadcast Center */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-amber-500" />
            <span>Platform Announcement Broadcast (Reflects to Farmers & Buyers)</span>
          </h3>
          {announcementSaved && (
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
              ✓ Broadcast Updated!
            </span>
          )}
        </div>
        <form onSubmit={handleSaveAnnouncement} className="space-y-3">
          <textarea
            rows={2}
            placeholder="Type official notification, market advisory, or subsidy notice to broadcast to all farmers..."
            value={announcementText}
            onChange={(e) => setAnnouncementText(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs shadow transition"
            >
              📢 Publish Announcement to Farmers
            </button>
            {announcementText && (
              <button
                type="button"
                onClick={handleClearAnnouncement}
                className="bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold px-4 py-2 rounded-xl text-xs transition"
              >
                Clear Broadcast
              </button>
            )}
          </div>
        </form>
      </div>

      {/* User Verification Table */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
          <Users className="w-5 h-5 text-emerald-600" />
          <span>Registered Farmers & Verification Management</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="p-3">User Name</th>
                <th className="p-3">Email / Phone</th>
                <th className="p-3">Role</th>
                <th className="p-3">District</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {recentUsers?.map((u: any) => (
                <tr key={u.id}>
                  <td className="p-3 font-bold text-slate-800">{u.name}</td>
                  <td className="p-3 text-slate-600">{u.email}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${u.role === 'FARMER' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="p-3 text-slate-600">{u.district}</td>
                  <td className="p-3">
                    {u.isVerified ? (
                      <span className="text-emerald-700 font-bold flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" /> Verified
                      </span>
                    ) : (
                      <span className="text-slate-400 font-bold">Unverified</span>
                    )}
                  </td>
                  <td className="p-3 flex items-center gap-2">
                    {u.role === 'FARMER' && (
                      <button
                        onClick={() => handleVerifyFarmer(u.id, u.isVerified)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                          u.isVerified ? 'bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200' : 'bg-emerald-600 text-white hover:bg-emerald-700'
                        }`}
                      >
                        {u.isVerified ? 'Revoke Verification' : '✓ Verify Farmer'}
                      </button>
                    )}
                    {u.role !== 'ADMIN' && (
                      <button
                        onClick={() => handleDeleteUser(u.id, u.name)}
                        className="px-2.5 py-1 rounded-lg text-xs font-bold bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 transition flex items-center gap-1"
                        title="Remove user from platform"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove User</span>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Listing Moderation Table */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
          <List className="w-5 h-5 text-blue-600" />
          <span>Recent Farmer Listings Moderation</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="p-3">Title</th>
                <th className="p-3">Farmer</th>
                <th className="p-3">Price</th>
                <th className="p-3">Featured</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {recentListings?.map((l: any) => (
                <tr key={l.id}>
                  <td className="p-3 font-bold text-slate-800">{l.title}</td>
                  <td className="p-3 text-slate-600">{l.farmer?.name || 'Farmer'}</td>
                  <td className="p-3 font-mono font-bold text-emerald-700">₹{l.price?.toLocaleString()}</td>
                  <td className="p-3">
                    {l.isFeatured ? (
                      <span className="bg-amber-100 text-amber-800 text-[10px] font-black px-2 py-0.5 rounded-full">
                        ★ Featured
                      </span>
                    ) : (
                      <span className="text-slate-400">Standard</span>
                    )}
                  </td>
                  <td className="p-3 flex items-center gap-2">
                    <button
                      onClick={() => handleToggleFeatureListing(l.id, l.isFeatured)}
                      className="px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200 transition"
                    >
                      {l.isFeatured ? 'Unfeature' : '★ Feature'}
                    </button>
                    <button
                      onClick={() => handleDeleteListing(l.id)}
                      className="p-1 text-rose-600 hover:bg-rose-50 rounded-lg transition"
                      title="Delete Listing"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

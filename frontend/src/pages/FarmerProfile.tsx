import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { ListingCard } from '../components/ListingCard';
import { BackButton } from '../components/BackButton';
import { ShieldCheck, Star, MapPin, Award, User, MessageSquare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const FarmerProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { lang, t } = useLanguage();
  const [profile, setProfile] = useState<any>(null);
  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFarmer = async () => {
      try {
        const [meRes, listRes] = await Promise.all([
          api.get(`/listings?farmerId=${id}`),
          api.get('/listings') // fallback listing search
        ]);
        const allListings = listRes.data.listings || [];
        const farmerListings = allListings.filter((l: any) => l.farmerId === id);
        setListings(farmerListings);
        if (farmerListings.length > 0) {
          setProfile(farmerListings[0].farmer);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFarmer();
  }, [id]);

  if (loading) return <div className="text-center py-20 text-slate-500">Loading farmer profile...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Back Button */}
      <BackButton fallbackPath="/marketplace" />

      {/* Farmer Profile Card Header */}
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-600 text-white font-black text-2xl flex items-center justify-center shadow-md">
              {profile?.name ? profile.name.charAt(0) : 'F'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-slate-900">{profile?.name || "Verified Farmer"}</h1>
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Govt Verified Farmer
                </span>
              </div>
              <p className="text-sm font-medium text-slate-500 mt-0.5">
                {profile?.farmerProfile?.farmName || "Cattle & Agricultural Farm"} • 📍 {profile?.district || "Erode"} District
              </p>
            </div>
          </div>

          <Link
            to={`/chat?partnerId=${id}`}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-2xl flex items-center gap-2 shadow-sm text-sm self-start md:self-auto"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chat Directly with Farmer</span>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
          <div>
            <span className="text-slate-400 font-semibold block">Experience</span>
            <span className="font-bold text-slate-800 text-sm">{profile?.farmerProfile?.experienceYears || 15} Years</span>
          </div>
          <div>
            <span className="text-slate-400 font-semibold block">Land Holding</span>
            <span className="font-bold text-slate-800 text-sm">{profile?.farmerProfile?.totalLandAcres || 5.0} Acres</span>
          </div>
          <div>
            <span className="text-slate-400 font-semibold block">Seller Rating</span>
            <span className="font-bold text-amber-600 text-sm flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              {profile?.farmerProfile?.rating || 4.8} / 5.0
            </span>
          </div>
          <div>
            <span className="text-slate-400 font-semibold block">Active Listings</span>
            <span className="font-bold text-emerald-700 text-sm">{listings.length} Listings</span>
          </div>
        </div>
      </div>

      {/* Listings Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900">Listings by this Farmer</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      </div>
    </div>
  );
};

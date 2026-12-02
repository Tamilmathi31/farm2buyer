import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Trash2, Edit, Award, CheckCircle } from 'lucide-react';

export const MyListings: React.FC = () => {
  const { user } = useAuth();
  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMine = async () => {
    try {
      const res = await api.get('/listings');
      const mine = (res.data.listings || []).filter((l: any) => l.farmerId === user?.id);
      setListings(mine);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchMine();
  }, [user]);

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this listing?")) {
      try {
        await api.delete(`/listings/${id}`);
        fetchMine();
      } catch (err) {
        alert("Failed to delete listing");
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">My Posted Listings</h1>
          <p className="text-xs text-slate-500">Manage your active marketplace listings & Digital Passports</p>
        </div>
        <Link to="/add-listing" className="bg-emerald-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl">
          + Add New Listing
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400">Loading listings...</div>
      ) : listings.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
          <p className="text-slate-500 text-sm">You haven't posted any listings yet.</p>
          <Link to="/add-listing" className="inline-block bg-emerald-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl">
            Post First Listing Now
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {listings.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
              <div className="flex items-center gap-4">
                <img
                  src={JSON.parse(item.imagesJson || '[]')[0] || "https://images.unsplash.com/photo-1546445317-29f4545f9d52?auto=format&fit=crop&w=800&q=80"}
                  alt={item.title}
                  className="w-20 h-20 rounded-xl object-cover shrink-0"
                />
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{item.title}</h3>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                    <span className="font-mono font-bold text-emerald-700 text-sm">₹{item.price.toLocaleString()}</span>
                    <span>• {item.locationDistrict}</span>
                    {item.animal && (
                      <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-mono font-bold text-[10px]">
                        ID: {item.animal.animalId}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link to={`/product/${item.id}`} className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-3 py-2 rounded-xl">
                  View Page
                </Link>

                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 text-rose-600 hover:bg-rose-50 rounded-xl"
                  title="Delete Listing"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { ListingCard } from '../components/ListingCard';
import { BackButton } from '../components/BackButton';
import { Heart } from 'lucide-react';

export const Wishlist: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/user/wishlist')
      .then((res) => setItems(res.data.wishlist || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <BackButton fallbackPath="/marketplace" />
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
          <span>My Saved Wishlist</span>
        </h1>
        <p className="text-xs text-slate-500">Track saved livestock listings & compare Smart Prices.</p>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400">Loading wishlist...</div>
      ) : items.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-2">
          <p className="text-slate-500 text-sm">Your wishlist is currently empty.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <ListingCard key={item.id} listing={item} />
          ))}
        </div>
      )}
    </div>
  );
};

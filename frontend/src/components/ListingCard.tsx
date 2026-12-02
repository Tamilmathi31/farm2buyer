import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ShieldCheck, Award, Heart, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export interface ListingCardProps {
  id: string;
  title: string;
  titleTa?: string;
  price: number;
  locationDistrict: string;
  locationTaluk?: string;
  imagesJson: string;
  category: {
    name: string;
    nameTa: string;
    icon: string;
    isLivestock: boolean;
  };
  farmer: {
    name: string;
    district: string;
    farmerProfile?: {
      farmName: string;
      isGovtVerified: boolean;
      rating: number;
    };
  };
  animal?: {
    animalId: string;
    breed: string;
    ageYears: number;
    weightKg: number;
    milkDailyLiters?: number;
    trustScore: number;
  } | null;
  priceRating?: 'FAIR' | 'HIGH' | 'LOW';
  isFeatured?: boolean;
  status?: string;
  reservedById?: string;
}

export const ListingCard: React.FC<{ listing: ListingCardProps }> = ({ listing }) => {
  const { lang } = useLanguage();

  const images = JSON.parse(listing.imagesJson || '[]');
  const imageUrl = images[0] || 'https://images.unsplash.com/photo-1546445317-29f4545f9d52?auto=format&fit=crop&w=800&q=80';

  const titleText = lang === 'ta' && listing.titleTa ? listing.titleTa : listing.title;
  const categoryName = lang === 'ta' ? listing.category.nameTa : listing.category.name;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col group relative">
      {/* Listing Status Badges */}
      {listing.status === 'RESERVED' && (
        <span className="absolute top-3 left-3 z-10 bg-slate-900 text-amber-400 font-extrabold text-[11px] uppercase tracking-wider px-3 py-1 rounded-full shadow border border-amber-400 flex items-center gap-1">
          🔒 RESERVED
        </span>
      )}
      {listing.status === 'SOLD' && (
        <span className="absolute top-3 left-3 z-10 bg-rose-600 text-white font-extrabold text-[11px] uppercase tracking-wider px-3 py-1 rounded-full shadow">
          SOLD
        </span>
      )}

      {/* Featured Pill */}
      {listing.isFeatured && listing.status !== 'RESERVED' && listing.status !== 'SOLD' && (
        <span className="absolute top-3 left-3 z-10 bg-amber-500 text-slate-950 font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
          ★ Featured Listing
        </span>
      )}

      {/* Trust Score Pill for Animal */}
      {listing.animal && (
        <div className="absolute top-3 right-3 z-10 bg-slate-900/85 backdrop-blur text-white text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-500/50 flex items-center gap-1">
          <Award className="w-3.5 h-3.5 text-amber-400" />
          <span>{listing.animal.trustScore}/100</span>
        </div>
      )}

      {/* Image Container */}
      <div className="h-52 w-full overflow-hidden bg-slate-100 relative">
        <img
          src={imageUrl}
          alt={titleText}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-slate-950/60 to-transparent"></div>
        <span className="absolute bottom-2 left-3 text-white text-xs font-medium flex items-center gap-1">
          <span>{listing.category.icon}</span> {categoryName}
        </span>
      </div>

      {/* Card Content */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Price & Asking Rating */}
          <div className="flex items-baseline justify-between mb-1">
            <span className="text-xl font-black text-slate-900 font-mono tracking-tight">
              ₹{listing.price.toLocaleString()}
            </span>
            {listing.priceRating === 'FAIR' && (
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                FAIR PRICE
              </span>
            )}
            {listing.priceRating === 'LOW' && (
              <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
                GREAT DEAL
              </span>
            )}
          </div>

          <h3 className="font-bold text-slate-800 text-base line-clamp-1 group-hover:text-emerald-700 transition">
            {titleText}
          </h3>

          <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
            <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>{listing.locationDistrict} {listing.locationTaluk ? `• ${listing.locationTaluk}` : ''}</span>
          </div>
        </div>

        {/* Animal Digital Passport Specs Pill */}
        {listing.animal ? (
          <div className="bg-emerald-50/70 p-2.5 rounded-xl border border-emerald-200/80 text-xs space-y-1">
            <div className="flex justify-between items-center text-[11px] font-mono text-emerald-800 font-bold">
              <span>Passport: {listing.animal.animalId}</span>
              <span className="text-emerald-700">✓ Vaccinated</span>
            </div>
            <div className="text-[11px] text-slate-600 font-medium">
              {listing.animal.breed} • {listing.animal.ageYears} yrs • {listing.animal.weightKg} kg
              {listing.animal.milkDailyLiters ? ` • ${listing.animal.milkDailyLiters} L/day` : ''}
            </div>
          </div>
        ) : (
          <div className="bg-slate-50 p-2 rounded-xl border border-slate-200 text-xs text-slate-500">
            Directly from verified farmer in {listing.locationDistrict}.
          </div>
        )}

        {/* Seller Info & Action */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-slate-600">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span className="font-medium truncate max-w-[120px]">{listing.farmer.name}</span>
          </div>

          <Link
            to={`/product/${listing.id}`}
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition"
          >
            {lang === 'ta' ? 'விவரங்கள்' : 'View Details'}
          </Link>
        </div>
      </div>
    </div>
  );
};

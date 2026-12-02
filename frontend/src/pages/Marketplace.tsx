import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import api from '../services/api';
import { ListingCard, ListingCardProps } from '../components/ListingCard';
import { Filter, Search, MapPin, RefreshCw } from 'lucide-react';

const TN_DISTRICTS = [
  "All", "Erode", "Thanjavur", "Madurai", "Coimbatore", "Tiruppur", 
  "Salem", "Dindigul", "Namakkal", "Tiruchirappalli", "Vellore", "Kanchipuram"
];

export const Marketplace: React.FC = () => {
  const { t, lang } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [categories, setCategories] = useState<any[]>([]);
  const [listings, setListings] = useState<ListingCardProps[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters state
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || 'All');
  const [selectedDistrict, setSelectedDistrict] = useState<string>(searchParams.get('district') || 'All');
  const [searchQuery, setSearchQuery] = useState<string>(searchParams.get('search') || '');
  const [isLivestockOnly, setIsLivestockOnly] = useState<boolean>(searchParams.get('isLivestock') === 'true');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');

  // Sync state with URL Search Params when URL changes
  useEffect(() => {
    const cat = searchParams.get('category');
    const dist = searchParams.get('district');
    const q = searchParams.get('search');
    const ls = searchParams.get('isLivestock');

    if (cat !== null) setSelectedCategory(cat || 'All');
    if (dist !== null) setSelectedDistrict(dist || 'All');
    if (q !== null) setSearchQuery(q || '');
    if (ls !== null) setIsLivestockOnly(ls === 'true');
  }, [searchParams]);

  const fetchListings = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedCategory !== 'All') params.append('category', selectedCategory);
      if (selectedDistrict !== 'All') params.append('district', selectedDistrict);
      if (searchQuery.trim()) params.append('search', searchQuery.trim());
      if (isLivestockOnly) params.append('isLivestock', 'true');
      if (minPrice) params.append('minPrice', minPrice);
      if (maxPrice) params.append('maxPrice', maxPrice);

      const queryString = params.toString();
      const url = queryString ? `/listings?${queryString}` : '/listings';

      const res = await api.get(url);
      setListings(res.data.listings || []);
    } catch (err) {
      console.error("Marketplace fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data.categories || []));
  }, []);

  useEffect(() => {
    fetchListings();
  }, [selectedCategory, selectedDistrict, isLivestockOnly, searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchListings();
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSelectedDistrict('All');
    setSearchQuery('');
    setIsLivestockOnly(false);
    setMinPrice('');
    setMaxPrice('');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          {lang === 'ta' ? 'தமிழ்நாடு வேளாண் & கால்நடை சந்தை' : 'Tamil Nadu Agricultural & Livestock Marketplace'}
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Direct listings from verified Tamil Nadu farmers with Digital Passport, Trust Score & AI Price.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Filters Sidebar */}
        <aside className="lg:col-span-3 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6 h-fit">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Filter className="w-4 h-4 text-emerald-600" />
              <span>{lang === 'ta' ? 'வடிகட்டிகள்' : 'Filter Marketplace'}</span>
            </h3>
            <button onClick={handleResetFilters} className="text-xs font-semibold text-slate-500 hover:text-emerald-600 flex items-center gap-1">
              <RefreshCw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Search Box */}
          <form onSubmit={handleSearchSubmit} className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block uppercase tracking-wider">Search</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search cow, goat, tractor..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-3 pr-8 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
              <button type="submit" className="absolute right-2.5 top-2.5 text-slate-400 hover:text-emerald-600">
                <Search className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>

          {/* District Select */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block uppercase tracking-wider">District</label>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-emerald-500"
            >
              {TN_DISTRICTS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          {/* Category List Pills */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block uppercase tracking-wider">Category</label>
            <div className="space-y-1 max-h-80 overflow-y-auto pr-1">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  selectedCategory === 'All' ? 'bg-emerald-600 text-white font-bold' : 'hover:bg-slate-100 text-slate-700'
                }`}
              >
                All Categories
              </button>

              <div className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider pt-2 px-1">Livestock</div>
              {categories.filter(c => c.isLivestock).map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.slug)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between transition ${
                    selectedCategory === c.slug ? 'bg-emerald-600 text-white font-bold' : 'hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <span>{c.icon} {lang === 'ta' ? c.nameTa : c.name}</span>
                  <span className="text-[10px] opacity-75 font-mono">Passport</span>
                </button>
              ))}

              <div className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider pt-3 px-1">Farm & Agriculture</div>
              {categories.filter(c => !c.isLivestock).map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.slug)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between transition ${
                    selectedCategory === c.slug ? 'bg-emerald-600 text-white font-bold' : 'hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <span>{c.icon} {lang === 'ta' ? c.nameTa : c.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Livestock Only Toggle */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">Digital Passport Animals Only</span>
            <input
              type="checkbox"
              checked={isLivestockOnly}
              onChange={(e) => setIsLivestockOnly(e.target.checked)}
              className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
            />
          </div>
        </aside>

        {/* Listings Grid */}
        <main className="lg:col-span-9 space-y-6">
          <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 text-xs text-slate-600">
            <span>
              {lang === 'ta'
                ? `Showing ${listings.length} marketplace listings`
                : `Showing ${listings.length} marketplace listings`}
            </span>
            <span className="font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              ✓ Direct Farmer Marketplace
            </span>
          </div>

          {loading ? (
            <div className="text-center py-16 text-slate-400 font-medium">Loading marketplace listings...</div>
          ) : listings.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto text-xl">
                🌾
              </div>
              <h3 className="font-bold text-slate-800 text-lg">No listings match your filter</h3>
              <p className="text-slate-500 text-xs">Try clearing search keywords or selecting all districts.</p>
              <button onClick={handleResetFilters} className="bg-emerald-600 text-white font-bold text-xs px-4 py-2 rounded-xl">
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {listings.map((item) => (
                <ListingCard key={item.id} listing={item} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

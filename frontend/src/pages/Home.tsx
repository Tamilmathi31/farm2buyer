import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import api from '../services/api';
import { ListingCard, ListingCardProps } from '../components/ListingCard';
import { DigitalPassportCard } from '../components/DigitalPassportCard';
import { TrustScoreCard } from '../components/TrustScoreCard';
import { SmartPriceBadge } from '../components/SmartPriceBadge';
import { 
  Sprout, ShieldCheck, Award, TrendingUp, ArrowRight, CheckCircle2, 
  MapPin, PhoneCall, ChevronRight, Sparkles, HeartHandshake, Target
} from 'lucide-react';

import step1Img from '../assets/step1-farmer-phone.jpg';
import step2Img from '../assets/step2-cow-nearby.jpg';
import step3Img from '../assets/step3-farmer-chat.jpg';
import step4Img from '../assets/step4-deal-handshake.jpg';
import heroBg from '../assets/hero-bg.jpg';

const DEFAULT_CATEGORIES = [
  // Livestock
  { id: 'c1', name: 'Buffalo', nameTa: 'எருமை', slug: 'buffalo', icon: '🐃', isLivestock: true },
  { id: 'c2', name: 'Bull', nameTa: 'காளை', slug: 'bull', icon: '🐂', isLivestock: true },
  { id: 'c3', name: 'Cow', nameTa: 'பசு மாடு', slug: 'cow', icon: '🐄', isLivestock: true },
  { id: 'c4', name: 'Goat', nameTa: 'ஆடு', slug: 'goat', icon: '🐐', isLivestock: true },
  { id: 'c5', name: 'Sheep', nameTa: 'செம்மறி ஆடு', slug: 'sheep', icon: '🐑', isLivestock: true },
  { id: 'c6', name: 'Horse', nameTa: 'குதிரை', slug: 'horse', icon: '🐎', isLivestock: true },
  { id: 'c7', name: 'Pig', nameTa: 'பன்றி', slug: 'pig', icon: '🐖', isLivestock: true },
  { id: 'c8', name: 'Country Dogs', nameTa: 'நாட்டு நாய்கள்', slug: 'country-dogs', icon: '🐕', isLivestock: true },
  { id: 'c9', name: 'Hen & Chicken', nameTa: 'நாட்டுக்கோழி', slug: 'hen-chicken', icon: '🐓', isLivestock: true },
  { id: 'c10', name: 'Duck', nameTa: 'வாத்து', slug: 'duck', icon: '🦆', isLivestock: true },

  // Farm & Agriculture
  { id: 'c11', name: 'Crops & Produce', nameTa: 'விளைபொருட்கள்', slug: 'crops-produce', icon: '🌾', isLivestock: false },
  { id: 'c12', name: 'Seeds', nameTa: 'விதை நெல் / விதைகள்', slug: 'seeds', icon: '🌱', isLivestock: false },
  { id: 'c13', name: 'Green Fodder', nameTa: 'பச்சைத் தீவனம்', slug: 'green-fodder', icon: '🌿', isLivestock: false },
  { id: 'c14', name: 'Dry Fodder', nameTa: 'உலர் தீவனம்', slug: 'dry-fodder', icon: '🍂', isLivestock: false },
  { id: 'c15', name: 'Paddy Straw', nameTa: 'வைக்கோல்', slug: 'paddy-straw', icon: '🌾', isLivestock: false },
  { id: 'c16', name: 'Farm Equipment', nameTa: 'பண்ணைக் கருவிகள்', slug: 'farm-equipment', icon: '🛠️', isLivestock: false },
  { id: 'c17', name: 'Farm Machinery', nameTa: 'வேளாண் இயந்திரங்கள்', slug: 'farm-machinery', icon: '🚜', isLivestock: false },
  { id: 'c18', name: 'Plants & Saplings', nameTa: 'செடிகள் & கன்றுகள்', slug: 'plants-saplings', icon: '🪴', isLivestock: false },
];

export const Home: React.FC = () => {
  const { t, lang } = useLanguage();
  const [categories, setCategories] = useState<any[]>([]);
  const [featuredListings, setFeaturedListings] = useState<ListingCardProps[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, listRes] = await Promise.all([
          api.get('/categories'),
          api.get('/listings?isFeatured=true')
        ]);
        const fetchedCats = catRes.data.categories || [];
        setCategories(fetchedCats.length > 0 ? fetchedCats : DEFAULT_CATEGORIES);
        setFeaturedListings(listRes.data.listings || []);
      } catch (err) {
        console.error("Home data fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Demo Animal Passport data for Home USP showcase
  const demoPassport = {
    animalId: "UL-10842",
    name: "Purebred Kangayam Cow",
    breed: "Kangayam Native",
    ageYears: 4,
    ageMonths: 2,
    gender: "Female",
    weightKg: 420,
    milkDailyLiters: 8.5,
    vaccinationStatus: "Up to Date",
    healthStatus: "Healthy & Verified",
    isVerified: true,
    photoUrl: step2Img,
    locationDistrict: "Erode",
    locationTaluk: "Perundurai",
    farmerName: "Muthusamy K",
    farmerFarmName: "Kangayam Cattle Farm",
    healthRecords: [
      {
        id: "hr1",
        recordDate: "2026-06-15",
        condition: "Routine Pregnancy & Health Check",
        veterinarian: "Dr. K. Arumugam, TANUVAS",
        treatment: "Multivitamin & Calcium Syrup",
        notes: "Excelente physical condition."
      }
    ],
    vaccinations: [
      {
        id: "v1",
        vaccineName: "FMD (Foot & Mouth Disease)",
        dateAdministered: "2026-03-12",
        administeredBy: "Erode Veterinary Dispensary"
      }
    ]
  };

  return (
    <div className="space-y-16 pb-16">
      {/* HERO SECTION */}
      <section className="relative w-full min-h-[85vh] sm:min-h-[90vh] flex items-center bg-slate-950 overflow-hidden rounded-b-3xl shadow-2xl">
        {/* Full-screen Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        
        {/* Dark Green Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-emerald-950/85 to-emerald-900/40 md:from-emerald-950/95 md:via-emerald-950/80 md:to-emerald-900/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-transparent to-emerald-950/50" />

        {/* Dynamic texture grid pattern overlay */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]" />
        
        {/* Left-center content container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 py-16 sm:py-24 flex items-center">
          <div className="max-w-2xl lg:max-w-3xl space-y-6 text-left">
            
            {/* Badge */}
            <div className="hero-animate-1 inline-flex items-center gap-2 bg-emerald-900/70 backdrop-blur-md border border-emerald-500/40 px-4.5 py-2 rounded-full text-xs sm:text-sm font-semibold text-emerald-200 shadow-lg">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Made in Tamil Nadu 🇮🇳</span>
            </div>

            {/* Heading */}
            <h1 className="hero-animate-2 text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight drop-shadow-md">
              Everything from the farm. Everything for the farm.
            </h1>

            {/* Tamil Text */}
            <p className="hero-animate-3 text-amber-300 font-semibold text-lg sm:text-xl md:text-2xl tracking-wide drop-shadow-sm">
              பண்ணையிலிருந்து அனைத்தும் — பண்ணைக்குத் தேவையான அனைத்தும்.
            </p>

            {/* Description */}
            <p className="hero-animate-4 text-slate-200 text-base sm:text-lg leading-relaxed font-normal max-w-2xl">
              Tamil Nadu’s farmer-first marketplace for livestock, crops, seeds, fodder, farm equipment, machinery and plants. Buy and sell directly with farmers. 0% commission. No middlemen.
            </p>

            {/* Buttons */}
            <div className="hero-animate-5 pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/marketplace"
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-base px-7 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-0.5 flex items-center gap-2"
              >
                <span>Explore Marketplace →</span>
              </Link>
              
              <Link
                to="/how-it-works"
                className="bg-emerald-900/80 hover:bg-emerald-800 backdrop-blur-md text-white font-bold text-base px-7 py-4 rounded-2xl border border-emerald-500/50 shadow-lg transition transform hover:-translate-y-0.5 flex items-center gap-2"
              >
                <span>See How It Works</span>
              </Link>
            </div>

            {/* Quick Stats Bar */}
            <div className="hero-animate-5 pt-6 grid grid-cols-3 gap-4 border-t border-emerald-800/80 text-xs sm:text-sm font-semibold max-w-xl">
              <div>
                <span className="text-amber-400 text-lg sm:text-xl font-black block font-mono">100%</span>
                <span className="text-emerald-200 text-xs sm:text-sm">Verified Passports</span>
              </div>
              <div>
                <span className="text-amber-400 text-lg sm:text-xl font-black block font-mono">0%</span>
                <span className="text-emerald-200 text-xs sm:text-sm">Farmer Commission</span>
              </div>
              <div>
                <span className="text-amber-400 text-lg sm:text-xl font-black block font-mono">38 TN</span>
                <span className="text-emerald-200 text-xs sm:text-sm">Districts Connected</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {t.categoriesTitle}
            </h2>
            <p className="text-sm text-slate-500 mt-1">Browse verified livestock and agricultural produce across Tamil Nadu</p>
          </div>
          <Link to="/marketplace" className="text-sm font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1">
            <span>View All</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 1. Livestock Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
            <span className="text-xl">🐄</span>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              {lang === 'ta' ? 'கால்நடைகள்' : 'Livestock'}
            </h3>
            <span className="bg-emerald-100 text-emerald-800 text-[11px] font-semibold px-2 py-0.5 rounded-full ml-auto">Digital Passport Eligible</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4">
            {categories.filter((cat) => cat.isLivestock).map((cat) => (
              <Link
                key={cat.id}
                to={`/marketplace?category=${encodeURIComponent(cat.slug)}`}
                className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-emerald-500 hover:shadow-md transition text-center space-y-2 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
                <h3 className="font-bold text-slate-800 text-sm group-hover:text-emerald-700">
                  {lang === 'ta' ? cat.nameTa : cat.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>

        {/* 2. Farm & Agriculture Section */}
        <div className="space-y-4 pt-4">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
            <span className="text-xl">🌾</span>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              {lang === 'ta' ? 'பண்ணை & விவசாயம்' : 'Farm & Agriculture'}
            </h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4">
            {categories.filter((cat) => !cat.isLivestock).map((cat) => (
              <Link
                key={cat.id}
                to={`/marketplace?category=${encodeURIComponent(cat.slug)}`}
                className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-emerald-500 hover:shadow-md transition text-center space-y-2 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
                <h3 className="font-bold text-slate-800 text-sm group-hover:text-emerald-700">
                  {lang === 'ta' ? cat.nameTa : cat.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* USP 1, 2, 3 EXPLAINERS SECTION */}
      <section className="bg-slate-100/70 py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {lang === 'ta' ? 'எங்கள் பிரத்யேக கண்டுபிடிப்பு' : 'Marketplace Innovations'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              {lang === 'ta' ? 'ஏன் Farm2Buyer மற்ற சந்தைகளை விட வேறுபட்டது?' : 'How Farm2Buyer Protects Farmers & Buyers'}
            </h2>
            <p className="text-slate-600 text-base">
              "Farm2Buyer does not only connect farmers and buyers; it helps buyers verify an animal's history and helps both sides understand its value."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* USP 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xl">
                🆔
              </div>
              <h3 className="text-xl font-bold text-slate-900">{t.digitalPassportTitle}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {t.digitalPassportDesc}
              </p>
              <ul className="text-xs text-slate-700 space-y-2 border-t border-slate-100 pt-4 font-medium">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Permanent UL-ID Number</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> TANUVAS Vet Health Logs</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Vaccination Certificate History</li>
              </ul>
            </div>

            {/* USP 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xl">
                🛡️
              </div>
              <h3 className="text-xl font-bold text-slate-900">{t.trustScoreTitle}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {t.trustScoreDesc}
              </p>
              <ul className="text-xs text-slate-700 space-y-2 border-t border-slate-100 pt-4 font-medium">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Government Farmer Verification</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Seller Rating History</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Profile Completeness Metric</li>
              </ul>
            </div>

            {/* USP 3 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-xl">
                📊
              </div>
              <h3 className="text-xl font-bold text-slate-900">{t.smartPriceTitle}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {t.smartPriceDesc}
              </p>
              <ul className="text-xs text-slate-700 space-y-2 border-t border-slate-100 pt-4 font-medium">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Estimated Fair Price Range</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> FAIR / HIGH / LOW Indicators</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Breed & Milk Yield Valuation</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED / NEARBY LISTINGS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {lang === 'ta' ? 'சிறப்பு & அண்மையிலுள்ள பதிவுகள்' : 'Featured Marketplace Listings'}
            </h2>
            <p className="text-sm text-slate-500 mt-1">Directly listed by verified farmers across Tamil Nadu</p>
          </div>
          <Link to="/marketplace" className="text-sm font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1">
            <span>Explore All</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12 text-slate-400">Loading marketplace listings...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredListings.map((item) => (
              <ListingCard key={item.id} listing={item} />
            ))}
          </div>
        )}
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#faf8f3] rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-sm space-y-16">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#5c7052]">
            HOW IT WORKS
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight tracking-tight">
            From your farm to a buyer nearby — in just a few taps.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            List anything from your farm, discover nearby buyers, chat directly and complete the deal. Simple, transparent and farmer-first.
          </p>
        </div>

        {/* 4 Alternating Photo Steps */}
        <div className="max-w-6xl mx-auto space-y-16 sm:space-y-24">
          {/* Step 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="space-y-4 order-2 md:order-1">
              <div className="w-9 h-9 rounded-full bg-[#e3eae0] text-[#3d5c2e] font-bold flex items-center justify-center text-sm">
                1
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 uppercase">
                POST YOUR LISTING
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                List livestock, crops, seeds, fodder, farm equipment, machinery, plants and saplings with photos, details, location and price.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <div className="rounded-3xl overflow-hidden shadow-md border border-slate-200/80 aspect-[4/3]">
                <img 
                  src={step1Img} 
                  alt="POST YOUR LISTING - Realistic Tamil Nadu farmer using phone to post a listing" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="order-1">
              <div className="rounded-3xl overflow-hidden shadow-md border border-slate-200/80 aspect-[4/3]">
                <img 
                  src={step2Img} 
                  alt="GET DISCOVERED NEARBY - Realistic Tamil Nadu farm with green crops and livestock" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 order-2">
              <div className="w-9 h-9 rounded-full bg-[#e3eae0] text-[#3d5c2e] font-bold flex items-center justify-center text-sm">
                2
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 uppercase">
                GET DISCOVERED NEARBY
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Buyers discover nearby products using category, location and distance filters (25–500 km across Tamil Nadu).
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="space-y-4 order-2 md:order-1">
              <div className="w-9 h-9 rounded-full bg-[#e3eae0] text-[#3d5c2e] font-bold flex items-center justify-center text-sm">
                3
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 uppercase">
                CHAT PRIVATELY
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Farmers and buyers chat directly, discuss products and agree on price. No middlemen.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <div className="rounded-3xl overflow-hidden shadow-md border border-slate-200/80 aspect-[4/3]">
                <img 
                  src={step3Img} 
                  alt="CHAT PRIVATELY - Tamil Nadu farmer using smartphone with produce and livestock around" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="order-1">
              <div className="rounded-3xl overflow-hidden shadow-md border border-slate-200/80 aspect-[4/3]">
                <img 
                  src={step4Img} 
                  alt="MEET & CLOSE THE DEAL - Tamil Nadu farmer and buyer meeting" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 order-2">
              <div className="w-9 h-9 rounded-full bg-[#e3eae0] text-[#3d5c2e] font-bold flex items-center justify-center text-sm">
                4
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 uppercase">
                MEET & CLOSE THE DEAL
              </h3>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Meet, inspect the livestock, produce or equipment and complete the transaction directly.
              </p>
            </div>
          </div>
        </div>

        {/* Nearest First Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/70 shadow-sm text-center space-y-5">
          <div className="w-12 h-12 rounded-full bg-[#eef4ea] text-[#3d5c2e] flex items-center justify-center mx-auto border border-emerald-100">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Nearest first — then as wide as you need
          </h3>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Start with nearby farms and expand your search up to 500 km across Tamil Nadu.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <span className="bg-slate-100 text-slate-700 text-xs font-bold px-4 py-1.5 rounded-full">25 km</span>
            <span className="bg-slate-100 text-slate-700 text-xs font-bold px-4 py-1.5 rounded-full">100 km</span>
            <span className="bg-slate-100 text-slate-700 text-xs font-bold px-4 py-1.5 rounded-full">500 km</span>
          </div>
        </div>

        {/* Bottom 4 Feature Icons Bar */}
        <div className="max-w-5xl mx-auto pt-8 border-t border-slate-200/80">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-1.5">
              <div className="w-10 h-10 rounded-full bg-[#eef4ea] text-[#3d5c2e] flex items-center justify-center mx-auto text-lg mb-2">
                🍃
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Free for farmers</h4>
              <p className="text-xs text-slate-500">No listing fees</p>
            </div>

            <div className="space-y-1.5">
              <div className="w-10 h-10 rounded-full bg-[#eef4ea] text-[#3d5c2e] flex items-center justify-center mx-auto text-lg mb-2">
                🌾
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Tamil-first</h4>
              <p className="text-xs text-slate-500">Built for our farmers</p>
            </div>

            <div className="space-y-1.5">
              <div className="w-10 h-10 rounded-full bg-[#eef4ea] text-[#3d5c2e] flex items-center justify-center mx-auto text-lg mb-2">
                🛡️
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Privacy-first</h4>
              <p className="text-xs text-slate-500">Number stays hidden</p>
            </div>

            <div className="space-y-1.5">
              <div className="w-10 h-10 rounded-full bg-[#eef4ea] text-[#3d5c2e] flex items-center justify-center mx-auto text-lg mb-2">
                ₹
              </div>
              <h4 className="font-bold text-slate-900 text-sm">0% commission</h4>
              <p className="text-xs text-slate-500">Keep 100% of the sale</p>
            </div>
          </div>
        </div>
      </section>

      {/* FARMER FIRST CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 rounded-3xl p-8 sm:p-12 text-slate-950 flex flex-col md:flex-row items-center justify-between gap-8 shadow-lg">
          <div className="space-y-3">
            <span className="bg-slate-950 text-amber-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              FARMERS, POST FOR FREE
            </span>
            <h2 className="text-3xl font-extrabold">Are you a Tamil Nadu farmer?</h2>
            <p className="text-slate-900 font-medium text-sm max-w-xl">
              Sell livestock, crops, seeds, fodder, equipment, machinery, plants and saplings directly to buyers. 0% commission. No middlemen.
            </p>
          </div>
          <Link
            to="/login?register=true"
            className="bg-slate-950 hover:bg-slate-900 text-white font-bold text-base px-8 py-4 rounded-2xl shadow-md transition whitespace-nowrap"
          >
            Register as Farmer
          </Link>
        </div>
      </section>
    </div>
  );
};

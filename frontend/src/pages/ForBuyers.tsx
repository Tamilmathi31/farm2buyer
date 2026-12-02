import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { ShieldCheck, ArrowRight, Sparkles, Target, Search } from 'lucide-react';
import step1Img from '../assets/step1-farmer-phone.jpg';

export const ForBuyers: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <div className="bg-[#faf8f3] min-h-screen pb-20 space-y-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-950 text-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden rounded-b-3xl shadow-xl">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-emerald-800/80 backdrop-blur border border-emerald-600/50 px-4 py-1.5 rounded-full text-xs font-bold text-amber-300">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{lang === 'ta' ? 'வாங்குபவர்களுக்காக' : 'FOR BUYERS'}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Find livestock, crops, farm equipment & machinery near you — buy with confidence.
            </h1>

            <p className="text-slate-200 text-base sm:text-lg max-w-2xl leading-relaxed">
              Browse livestock, crops, seeds, fodder, farm equipment, machinery, plants and saplings from farmers in your district. See the distance on every listing, chat privately, and inspect items in person before you pay.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/marketplace"
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-base px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition flex items-center gap-2"
              >
                <span>Explore Nearby Listings</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 aspect-[4/3]">
              <img 
                src={step1Img} 
                alt="Browse Livestock, Equipment & Farm Products Nearby" 
                className="w-full h-full object-cover" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Buy Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#5c7052]">
            WHY BUY ON FARM2BUYER?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Direct farmer connection with verified details & machinery options.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-2xl">
              🎯
            </div>
            <h3 className="text-xl font-bold text-slate-900">Nearest first search</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              We prioritize local connections to save you transport costs. Search livestock, produce, fodder, farm equipment and machinery starting at 25 km and expand up to 500 km across Tamil Nadu.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-2xl">
              🆔
            </div>
            <h3 className="text-xl font-bold text-slate-900">Digital Passports & Verified Specs</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Inspect TANUVAS veterinary medical logs for livestock, or verified specifications, condition details, and seller profiles for machinery, equipment, seeds, and crops.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-2xl">
              💬
            </div>
            <h3 className="text-xl font-bold text-slate-900">Chat privately & negotiate</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Message verified farmers directly in the app. Ask questions, clarify machinery or livestock details, and negotiate prices before scheduling a physical farm visit.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-800 flex items-center justify-center font-bold text-2xl">
              🤝
            </div>
            <h3 className="text-xl font-bold text-slate-900">Inspect & close offline</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Meet at the farm, inspect the livestock, produce, equipment or machinery in person, and complete the deal directly with the farmer with 0% middleman fees.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-4">
        <div className="bg-emerald-900 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-xl">
          <h2 className="text-3xl font-extrabold">Looking for livestock, crops, fodder, equipment or machinery?</h2>
          <p className="text-emerald-200 text-sm max-w-xl mx-auto">
            Browse verified listings in your district with transparent price estimations, verified digital passports, and equipment details.
          </p>
          <Link
            to="/marketplace"
            className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-8 py-4 rounded-2xl transition"
          >
            <span>Browse Marketplace Now</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};


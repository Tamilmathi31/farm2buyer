import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Heart, ShieldCheck, Globe, CheckCircle2, Sparkles } from 'lucide-react';
import stepDeal from '../assets/step-deal.jpg';

export const About: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <div className="bg-[#faf8f3] min-h-screen pb-20 space-y-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-950 text-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden rounded-b-3xl shadow-xl">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-emerald-800/80 backdrop-blur border border-emerald-600/50 px-4 py-1.5 rounded-full text-xs font-bold text-amber-300">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{lang === 'ta' ? 'எங்களைப் பற்றி' : 'ABOUT FARM2BUYER'}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Built for the farmer — by people who listen.
            </h1>

            <p className="text-slate-200 text-base sm:text-lg max-w-2xl leading-relaxed">
              Farm2Buyer is a Tamil-first marketplace for the farmers of Tamil Nadu — livestock, farm equipment and fodder. We help you buy and sell directly, from home — no middlemen, no commission.
            </p>

            <p className="text-emerald-200 text-sm font-medium">
              Posting is always free for farmers. Forever. We earn from an active marketplace existing — never from the farmers who create it.
            </p>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20">
              <img 
                src={stepDeal} 
                alt="Farmers closing deal outdoors" 
                className="w-full h-full object-cover" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why We Built Farm2Buyer */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-sm space-y-6">
        <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#5c7052]">
          OUR STORY
        </span>
        <h2 className="text-3xl font-extrabold text-slate-900">
          Why we built Farm2Buyer
        </h2>
        <p className="text-slate-700 text-base leading-relaxed">
          The tools that reach farmers today are English-only, generic classifieds, or noisy social-media groups.
        </p>
        <p className="text-slate-700 text-base leading-relaxed">
          We built the one that actually fits the farmer — <strong className="font-extrabold text-slate-950">Tamil by default, location-aware, free for farmers</strong>, and simple enough for a low-end phone.
        </p>
      </section>

      {/* Core Promises */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#5c7052]">
            OUR PROMISE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Four pillars that protect every transaction.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-2">
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-xl font-bold mb-3">
              🌾
            </div>
            <h3 className="font-bold text-slate-900 text-base">Farmer-first</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Designed around the needs of local livestock owners and agricultural workers across 38 TN districts.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-2">
            <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-xl font-bold mb-3">
              🗣️
            </div>
            <h3 className="font-bold text-slate-900 text-base">Tamil-first</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Full native Tamil language support across all listings, categories, and passport logs.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-2">
            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center text-xl font-bold mb-3">
              🛡️
            </div>
            <h3 className="font-bold text-slate-900 text-base">Direct & safe</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              In-app messaging protects phone numbers while enabling safe, direct physical inspections.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-2">
            <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-800 flex items-center justify-center text-xl font-bold mb-3">
              ₹
            </div>
            <h3 className="font-bold text-slate-900 text-base">No commission, ever</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              0% fees on all sales. Keep 100% of your earnings on every animal, tractor, or crop transaction.
            </p>
          </div>
        </div>
      </section>

      {/* Made in TN Footer Box */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-2">
          <span className="text-emerald-700 font-bold text-sm block">Made in Tamil Nadu ❤️</span>
          <p className="text-slate-600 text-xs max-w-md mx-auto">
            Farm2Buyer is built in Namakkal, Tamil Nadu. A dedicated team building for our own agricultural community.
          </p>
        </div>
      </section>
    </div>
  );
};

import React from 'react';
import { Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

import step1Img from '../assets/step1-farmer-phone.jpg';
import step2Img from '../assets/step2-cow-nearby.jpg';
import step3Img from '../assets/step3-farmer-chat.jpg';
import step4Img from '../assets/step4-deal-handshake.jpg';

export const HowItWorks: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <div className="bg-[#faf8f3] min-h-screen py-16 px-4 sm:px-6 lg:px-8 space-y-20">
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#5c7052]">
          HOW IT WORKS
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight tracking-tight">
          From your farm to a buyer nearby — in just a few taps.
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
          List anything from your farm, discover nearby buyers, chat directly and complete the deal. Simple, transparent and farmer-first.
        </p>
      </div>

      {/* 4 Steps Container */}
      <div className="max-w-6xl mx-auto space-y-16 sm:space-y-24">
        
        {/* Step 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="space-y-4 order-2 md:order-1">
            <div className="w-9 h-9 rounded-full bg-[#e3eae0] text-[#3d5c2e] font-bold flex items-center justify-center text-sm">
              1
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 uppercase">
              POST YOUR LISTING
            </h2>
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
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 uppercase">
              GET DISCOVERED NEARBY
            </h2>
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
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 uppercase">
              CHAT PRIVATELY
            </h2>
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
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 uppercase">
              MEET & CLOSE THE DEAL
            </h2>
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

      {/* FARMER CTA */}
      <div className="max-w-6xl mx-auto pt-6">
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
      </div>
    </div>
  );
};


import React from 'react';
import { CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export const Pricing: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center space-y-3">
        <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          0% Commission Policy
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Farmer-First Free Pricing</h1>
        <p className="text-slate-500 text-sm max-w-xl mx-auto">
          We believe farmers should keep 100% of their earnings. No middleman cuts, no hidden transaction fees.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Free Plan */}
        <div className="bg-white p-8 rounded-3xl border-2 border-emerald-600 shadow-lg space-y-6 relative">
          <span className="absolute -top-3 left-6 bg-emerald-600 text-white font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full">
            Standard Plan
          </span>
          <div>
            <h3 className="text-xl font-bold text-slate-900">Farmer Direct Plan</h3>
            <span className="text-4xl font-black text-emerald-700 font-mono block mt-2">₹0 / forever</span>
          </div>

          <ul className="space-y-3 text-xs font-semibold text-slate-700">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Unlimited Animal & Produce Listings</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Animal Digital Passport Creation (UL-ID)</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Automatic 0–100 Trust Score Computation</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Smart Price Estimation</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Direct Buyer Chat & Calls</li>
          </ul>
        </div>

        {/* Featured Boost Plan */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900">Featured Boost (Optional)</h3>
            <span className="text-4xl font-black text-slate-900 font-mono block mt-2">₹99 / listing</span>
          </div>

          <ul className="space-y-3 text-xs font-semibold text-slate-700">
            <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-amber-500" /> Pin listing to Top of Marketplace</li>
            <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-amber-500" /> 5x Higher Buyer Visibility</li>
            <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-amber-500" /> Featured Gold Badge on Passport</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

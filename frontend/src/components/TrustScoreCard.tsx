import React from 'react';
import { Award, ShieldCheck, CheckCircle2, Info, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export interface TrustScoreProps {
  score: number;
  breakdown?: {
    farmerVerification: number;
    healthRecords: number;
    vaccinations: number;
    sellerRating: number;
    profileCompleteness: number;
  };
  explanation?: string;
}

export const TrustScoreCard: React.FC<TrustScoreProps> = ({ score, breakdown, explanation }) => {
  const { lang } = useLanguage();

  const defaultBreakdown = breakdown || {
    farmerVerification: 25,
    healthRecords: 25,
    vaccinations: 20,
    sellerRating: 15,
    profileCompleteness: 14
  };

  const getScoreColor = (s: number) => {
    if (s >= 85) return 'from-emerald-500 to-emerald-700 text-emerald-600 border-emerald-500';
    if (s >= 70) return 'from-amber-500 to-amber-700 text-amber-600 border-amber-500';
    return 'from-rose-500 to-rose-700 text-rose-600 border-rose-500';
  };

  return (
    <div className="bg-gradient-to-br from-white to-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              {lang === 'ta' ? 'நம்பகத்தன்மை புள்ளி (Trust Score)' : 'Animal Trust Score'}
            </h3>
            <p className="text-xs text-slate-500">Transparent 0–100 verification score</p>
          </div>
        </div>

        {/* Big Score Circle */}
        <div className="flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-2xl border border-emerald-200">
          <span className="text-3xl font-black text-emerald-700 font-mono tracking-tight">{score}</span>
          <span className="text-xs font-bold text-emerald-600 uppercase">/ 100</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1">
        <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
          <div 
            className="bg-emerald-600 h-2.5 rounded-full transition-all duration-500" 
            style={{ width: `${score}%` }}
          />
        </div>
        <div className="flex justify-between text-[11px] font-semibold text-slate-500">
          <span>0 (Low Trust)</span>
          <span>50 (Moderate)</span>
          <span className="text-emerald-700 font-bold">100 (High Trust & Verified)</span>
        </div>
      </div>

      {/* Breakdown Items */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 text-xs space-y-2.5">
        <div className="font-semibold text-slate-700 text-xs uppercase tracking-wider mb-2">
          {lang === 'ta' ? 'புள்ளி கணக்கீடு விவரம்' : 'Score Calculation Breakdown'}
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-slate-600 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Govt Verified Farmer
          </span>
          <span className="font-mono font-bold text-slate-800">{defaultBreakdown.farmerVerification} / 25 pts</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-slate-600 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Veterinary Medical Log
          </span>
          <span className="font-mono font-bold text-slate-800">{defaultBreakdown.healthRecords} / 25 pts</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-slate-600 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Vaccination Compliance
          </span>
          <span className="font-mono font-bold text-slate-800">{defaultBreakdown.vaccinations} / 20 pts</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-slate-600 flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            Seller Historical Rating
          </span>
          <span className="font-mono font-bold text-slate-800">{defaultBreakdown.sellerRating} / 15 pts</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-slate-600 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Profile & Photo Completeness
          </span>
          <span className="font-mono font-bold text-slate-800">{defaultBreakdown.profileCompleteness} / 15 pts</span>
        </div>
      </div>

      {/* Explanation Text */}
      <div className="flex items-start gap-2 text-xs bg-emerald-50/70 p-3 rounded-xl text-emerald-900 border border-emerald-200/80">
        <Info className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          {explanation || "High trust score based on government verified farmer, complete vaccination history, and verified health checkups."}
        </p>
      </div>
    </div>
  );
};

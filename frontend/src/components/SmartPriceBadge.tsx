import React from 'react';
import { Tag, Sparkles, CheckCircle, AlertTriangle, Cpu, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export interface SmartPriceProps {
  askingPrice: number;
  recommendedPrice: number;
  priceRangeMin: number;
  priceRangeMax: number;
  priceRating: 'FAIR' | 'HIGH' | 'LOW' | 'GREAT_DEAL' | 'ABOVE_MARKET' | string;
  explanation?: string;
  isOwner?: boolean;
  modelName?: string;
  sellerInsight?: string;
  metrics?: {
    mae?: number;
    rmse?: number;
    r2?: number;
  };
}

export const SmartPriceBadge: React.FC<SmartPriceProps> = ({
  askingPrice,
  recommendedPrice,
  priceRangeMin,
  priceRangeMax,
  priceRating,
  explanation,
  isOwner = false,
  modelName = 'Random Forest Regressor',
  sellerInsight,
  metrics
}) => {
  const { lang } = useLanguage();

  const isLow = priceRating === 'LOW' || priceRating === 'GREAT_DEAL';
  const isHigh = priceRating === 'HIGH' || priceRating === 'ABOVE_MARKET';

  const getStatusBadge = () => {
    if (isHigh) {
      return {
        label: lang === 'ta' ? 'சந்தை விலையை விட அதிகம்' : 'ABOVE MARKET PRICE',
        bg: 'bg-amber-100 text-amber-800 border-amber-300',
        icon: <AlertTriangle className="w-4 h-4 text-amber-600" />
      };
    }
    
    if (isLow) {
      // Requirement 11: Seller must NOT see "GREAT DEAL" on their own listing
      if (isOwner) return null;

      return {
        label: lang === 'ta' ? 'சிறந்த சலுகை விலை' : 'GREAT DEAL',
        bg: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        icon: <Tag className="w-4 h-4 text-emerald-600" />
      };
    }

    return {
      label: lang === 'ta' ? 'சந்தை நியாயமான விலை' : 'FAIR MARKET PRICE',
      bg: 'bg-blue-100 text-blue-800 border-blue-300',
      icon: <CheckCircle className="w-4 h-4 text-blue-600" />
    };
  };

  const status = getStatusBadge();

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-800 text-white flex items-center justify-center font-bold shadow-sm">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-slate-900 text-base">
                {lang === 'ta' ? 'AI விலை மதிப்பீடு' : 'AI-Powered Price Estimator'}
              </h3>
              <Sparkles className="w-4 h-4 text-amber-500" />
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">
                Powered by Random Forest
              </span>
            </div>
          </div>
        </div>

        {status && (
          <div className={`px-3 py-1 rounded-full text-xs font-black border flex items-center gap-1.5 self-start sm:self-auto ${status.bg}`}>
            {status.icon}
            <span>{status.label}</span>
          </div>
        )}
      </div>

      {/* Main Prices Display Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
        {/* Estimated Market Price */}
        <div className="p-2 border-b sm:border-b-0 sm:border-r border-slate-200">
          <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
            {lang === 'ta' ? 'AI கணக்கிட்ட சந்தை விலை' : 'Estimated Market Price'}
          </span>
          <span className="font-mono text-xl font-black text-emerald-700">
            ₹{recommendedPrice.toLocaleString()}
          </span>
        </div>

        {/* Estimated Range */}
        <div className="p-2 border-b sm:border-b-0 sm:border-r border-slate-200">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            {lang === 'ta' ? 'மதிப்பீடு செய்யப்பட்ட சந்தை வரம்பு' : 'Estimated Market Range'}
          </span>
          <span className="font-mono text-sm font-bold text-slate-800">
            ₹{priceRangeMin.toLocaleString()} – ₹{priceRangeMax.toLocaleString()}
          </span>
        </div>

        {/* Asking Price */}
        <div className="p-2">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            {lang === 'ta' ? 'விற்பனையாளர் கேட்கும் விலை' : 'Seller Asking Price'}
          </span>
          <span className="font-mono text-xl font-black text-slate-900">
            ₹{askingPrice.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Seller View Insight vs Buyer View Description */}
      {isOwner ? (
        <div className={`text-xs border p-3.5 rounded-xl leading-relaxed font-medium ${
          isLow ? 'bg-amber-50 text-amber-950 border-amber-200' : 'bg-slate-50 text-slate-700 border-slate-200'
        }`}>
          <p>
            <span className="font-extrabold text-slate-900">💡 Price Insight:</span>{' '}
            {sellerInsight || (isLow
              ? (lang === 'ta'
                ? 'உங்கள் கேட்கும் விலை மதிப்பீடு செய்யப்பட்ட சந்தை வரம்பை விட குறைவாக உள்ளது. உங்கள் விலையை மறுபரிசீலனை செய்வதைக் கருத்தில் கொள்ளுங்கள்.'
                : 'Your asking price is below the estimated market range. Consider reviewing your price.')
              : (lang === 'ta'
                ? 'உங்கள் கேட்கும் விலை தற்போதைய சந்தை வரம்புடன் ஒத்துப்போகிறது.'
                : 'Your asking price aligns well with the estimated market range.'))}
          </p>
        </div>
      ) : (
        <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200/80 space-y-1">
          <p className="flex items-center gap-1.5 font-medium text-slate-700">
            <Info className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
            <span>
              {explanation || (lang === 'ta'
                ? 'Random Forest Regressor மாதிரியால் கணக்கிடப்பட்ட மதிப்பீடு.'
                : 'Estimated market price calculated using a Random Forest Regressor trained on Tamil Nadu livestock transactions.')}
            </span>
          </p>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface BackButtonProps {
  label?: string;
  fallbackPath?: string;
  className?: string;
  variant?: 'link' | 'button' | 'pill';
}

export const BackButton: React.FC<BackButtonProps> = ({
  label,
  fallbackPath,
  className = '',
  variant = 'link'
}) => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleBack = () => {
    // If browser history has previous entries, go back; otherwise go to fallback path
    if (window.history.length > 1 && window.history.state?.idx > 0) {
      navigate(-1);
    } else if (fallbackPath) {
      navigate(fallbackPath);
    } else {
      navigate(-1);
    }
  };

  const displayText = label || (t && (t as any).back) || 'Back';

  if (variant === 'button') {
    return (
      <button
        onClick={handleBack}
        type="button"
        className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl shadow-xs transition duration-200 hover:text-emerald-700 active:scale-95 cursor-pointer ${className}`}
      >
        <ArrowLeft className="w-4 h-4 text-slate-500 group-hover:text-emerald-700 transition-transform group-hover:-translate-x-0.5" />
        <span>{displayText}</span>
      </button>
    );
  }

  if (variant === 'pill') {
    return (
      <button
        onClick={handleBack}
        type="button"
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold text-slate-600 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 rounded-full transition duration-200 cursor-pointer ${className}`}
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>{displayText}</span>
      </button>
    );
  }

  // Default 'link' variant
  return (
    <button
      onClick={handleBack}
      type="button"
      className={`inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-700 transition duration-150 group cursor-pointer ${className}`}
    >
      <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
      <span>{displayText}</span>
    </button>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, ShieldCheck, Award, Heart, Phone, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                <Sprout className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">
                Farm2<span className="text-emerald-500">Buyer</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {lang === 'ta'
                ? 'தமிழ்நாடு விவசாயிகளுக்கான நம்பிக்கையான கால்நடை மற்றும் விவசாய பொருட்கள் விற்பனை தளம்.'
                : 'Tamil Nadu farmer-first marketplace guaranteeing digital livestock verification, transparent pricing & direct farmer contact.'}
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-950/60 p-2.5 rounded-lg border border-emerald-800">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{lang === 'ta' ? 'அரசு சரிபார்க்கப்பட்ட சுயவிவரங்கள்' : '100% Verified Animal Digital Passports'}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              {lang === 'ta' ? 'முக்கிய பக்கங்கள்' : 'Quick Navigation'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/marketplace" className="hover:text-emerald-400 transition">Marketplace</Link></li>
              <li><Link to="/how-it-works" className="hover:text-emerald-400 transition">How Digital Passport Works</Link></li>
              <li><Link to="/pricing" className="hover:text-emerald-400 transition">0% Commission Policy</Link></li>
              <li><Link to="/about" className="hover:text-emerald-400 transition">About Farm2Buyer</Link></li>
            </ul>
          </div>

          {/* Core USPs */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              {lang === 'ta' ? 'சிறப்பு அம்சங்கள்' : 'Platform Innovations'}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>Animal Digital Passport (F2B-ID)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>0-100 Animal Trust Score</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>Smart Price Valuation</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>Private Buyer-Farmer Chat</span>
              </li>
            </ul>
          </div>

          {/* Contact / Districts */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              {lang === 'ta' ? 'தொடர்புகளுக்கு' : 'Tamil Nadu Hubs'}
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-emerald-400" /> Erode, Thanjavur, Madurai, Coimbatore, Namakkal</li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-emerald-400" /> Helpline: +91 98765 43210</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-emerald-400" /> support@farm2buyer.tn</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Farm2Buyer. Built for Tamil Nadu Farmers SOP Project.</p>
          <div className="flex items-center gap-4">
            <Link to="/about" className="hover:underline">Terms</Link>
            <Link to="/about" className="hover:underline">Privacy Policy</Link>
            <Link to="/admin" className="hover:underline text-emerald-500">Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

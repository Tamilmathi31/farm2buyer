import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../services/translations';

type Language = 'en' | 'ta';

interface LanguageContextType {
  lang: Language;
  toggleLanguage: () => void;
  t: typeof translations['en'];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('farm2buyer_lang') || localStorage.getItem('uzhavanlink_lang');
    return (saved as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('farm2buyer_lang', lang);
  }, [lang]);

  const toggleLanguage = () => {
    setLang(prev => (prev === 'en' ? 'ta' : 'en'));
  };

  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

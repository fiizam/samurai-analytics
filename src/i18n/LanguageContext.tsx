"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations, Language } from './translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (keyPath: string, variables?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    // Read from localStorage on client-side mount
    const saved = localStorage.getItem('samurai-lang') as Language;
    if (saved && (saved === 'en' || saved === 'id' || saved === 'it')) {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('samurai-lang', lang); // Persist selection
  };

  const t = (keyPath: string, variables?: Record<string, string | number>): string => {
    const keys = keyPath.split('.');
    let current: any = translations[language];
    
    // Fallback to English if translation is missing in selected language
    if (!current) {
      current = translations['en'];
    }

    for (const key of keys) {
      if (current === undefined || current[key] === undefined) {
        // Try fallback to English dictionary
        let fallbackCurrent: any = translations['en'];
        for (const fbKey of keys) {
          if (fallbackCurrent && fallbackCurrent[fbKey] !== undefined) {
            fallbackCurrent = fallbackCurrent[fbKey];
          } else {
            fallbackCurrent = undefined;
            break;
          }
        }
        if (fallbackCurrent !== undefined) {
          current = fallbackCurrent;
          break; // Stop going deeper since we found fallback
        } else {
          console.warn(`Translation key not found: ${keyPath}`);
          return keyPath;
        }
      } else {
        current = current[key];
      }
    }
    
    if (typeof current !== 'string') {
      return keyPath;
    }

    let result = current;
    if (variables) {
      Object.entries(variables).forEach(([key, value]) => {
        result = result.replace(new RegExp(`{${key}}`, 'g'), String(value));
      });
    }
    return result;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

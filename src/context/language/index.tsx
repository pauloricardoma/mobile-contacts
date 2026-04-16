import React, { createContext, use, useMemo } from 'react';
import { LanguageContextModel, LanguageProviderProps } from './language.model';
import { useLanguage } from './useLanguage';

const LanguageContext = createContext<LanguageContextModel>({
  language: 'pt',
  isLoading: false,
  changeLanguage: () => Promise.resolve(),
});

export function LanguageProvider({ children }: LanguageProviderProps) {
  const { language, isLoading, changeLanguage } = useLanguage()

  const value = useMemo(() => ({
    language,
    isLoading,
    changeLanguage,
  }), [language, isLoading, changeLanguage]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguageContext = () => use(LanguageContext); 

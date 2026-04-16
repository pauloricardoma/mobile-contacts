export type Language = 'pt' | 'en';

export interface LanguageContextModel {
  language: Language;
  isLoading: boolean;
  changeLanguage: (language: Language) => Promise<void>;
}

export interface LanguageProviderProps {
  children: React.ReactNode;
}

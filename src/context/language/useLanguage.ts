import { STORAGE_KEYS } from '@/constants/storage-keys'
import { useSecureStorage } from '@/hooks/useSecureStorage'
import dayjs from 'dayjs'
import 'dayjs/locale/en'
import 'dayjs/locale/pt-br'
import { useCallback, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Language, LanguageContextModel } from './language.model'

const dayjsLocaleMap: Record<Language, string> = {
  pt: 'pt-br',
  en: 'en',
}

export const useLanguage = (): LanguageContextModel => {
  const { setItem, getItem } = useSecureStorage();
  const { i18n } = useTranslation();
  const [language, setLanguage] = useState<Language>(i18n.language as Language);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const savedLanguage = await getItem(STORAGE_KEYS.LANGUAGE)

        if (savedLanguage && (savedLanguage === 'pt' || savedLanguage === 'en')) {
          dayjs.locale(dayjsLocaleMap[savedLanguage])
          setLanguage(savedLanguage)
          await i18n.changeLanguage(savedLanguage)
        }
      } catch (error) {
        console.error('Error loading language:', error)
      }
    }

    loadLanguage()
  }, [i18n, getItem])

  useEffect(() => {
    const handleLanguageChange = (lng: string) => {
      setLanguage(lng as Language)
    }
    i18n.on('languageChanged', handleLanguageChange)

    return () => {
      i18n.off('languageChanged', handleLanguageChange)
    }
  }, [i18n])

  const changeLanguage = useCallback(async (newLanguage: Language) => {
    try {
      setIsLoading(true)
      dayjs.locale(dayjsLocaleMap[newLanguage])
      await Promise.all([
        i18n.changeLanguage(newLanguage),
        setItem(STORAGE_KEYS.LANGUAGE, newLanguage),
      ]);
      setLanguage(newLanguage)
    } catch (error) {
      console.error('Error changing language:', error)
    } finally {
      setIsLoading(false)
    }
  }, [i18n, setItem])

  return {
    language,
    isLoading,
    changeLanguage,
  }
}

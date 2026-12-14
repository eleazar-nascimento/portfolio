'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { portfolioDataPt, type PortfolioData } from '../data/profile'
import { portfolioDataEn } from '../data/profile.en'
import {
  uiTranslations,
  type Locale,
  type UITranslations,
} from './translations'

const STORAGE_KEY = 'portfolio-locale'

const portfolioByLocale: Record<Locale, PortfolioData> = {
  pt: portfolioDataPt,
  en: portfolioDataEn,
}

type LanguageContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  toggleLocale: () => void
  content: PortfolioData
  t: UITranslations
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
)

function isValidLocale(value: string | null): value is Locale {
  return value === 'pt' || value === 'en'
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('pt')

  const applyDocumentLang = useCallback((nextLocale: Locale) => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = nextLocale === 'en' ? 'en' : 'pt-BR'
    }
  }, [])

  const setLocale = useCallback(
    (nextLocale: Locale) => {
      setLocaleState(nextLocale)
      applyDocumentLang(nextLocale)

      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(STORAGE_KEY, nextLocale)
          document.cookie = `${STORAGE_KEY}=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`
        } catch {
          // Ignore storage write errors in restricted environments
        }
      }
    },
    [applyDocumentLang],
  )

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'pt' ? 'en' : 'pt')
  }, [locale, setLocale])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const queryLang = params.get('lang')

    if (isValidLocale(queryLang)) {
      setLocale(queryLang)
      return
    }

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (isValidLocale(saved)) {
        setLocaleState(saved)
        applyDocumentLang(saved)
        return
      }
    } catch {
      // Ignore storage read errors
    }

    applyDocumentLang('pt')
  }, [applyDocumentLang, setLocale])

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      content: portfolioByLocale[locale],
      t: uiTranslations[locale],
    }),
    [locale, setLocale, toggleLocale],
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

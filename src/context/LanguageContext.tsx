import { createContext, useContext, useEffect, useState } from 'react'
import i18n from '../config/i18n/i18n'
import type { Language } from '../types/common'

interface LanguageContextValue {
  language: Language
  setLanguage: (l: Language) => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function applyLanguage(lang: Language) {
  const dir = lang === 'fa' ? 'rtl' : 'ltr'
  document.documentElement.setAttribute('dir', dir)
  document.documentElement.setAttribute('lang', lang)
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('language') as Language) ?? 'en'
  })

  useEffect(() => {
    void i18n.changeLanguage(language)
    applyLanguage(language)
  }, [language])

  const setLanguage = (l: Language) => {
    localStorage.setItem('language', l)
    setLanguageState(l)
    void i18n.changeLanguage(l)
    applyLanguage(l)
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}

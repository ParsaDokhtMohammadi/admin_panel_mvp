import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router'
import { useTheme } from '../../../context/ThemeContext'
import { useLanguage } from '../../../context/LanguageContext'
import type { Theme } from '../../../types/common'

const routeTitles: Record<string, string> = {
  '/': 'nav.dashboard',
  '/orders': 'nav.orders',
  '/customers': 'nav.customers',
  '/products': 'nav.products',
  '/analytics': 'nav.analytics',
  '/settings': 'nav.settings',
}

const themeIcons: Record<Theme, React.ReactNode> = {
  light: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  dark: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
  ),
  system: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
}

const themeOrder: Theme[] = ['light', 'dark', 'system']

interface TopNavProps {
  onMenuClick: () => void
}

export function TopNav({ onMenuClick }: TopNavProps) {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const { theme, setTheme } = useTheme()
  const { language, setLanguage } = useLanguage()

  const titleKey = routeTitles[pathname] ?? 'nav.dashboard'

  const cycleTheme = () => {
    const nextIdx = (themeOrder.indexOf(theme) + 1) % themeOrder.length
    setTheme(themeOrder[nextIdx])
  }

  return (
    <header className="h-16 bg-[var(--bg-surface)] border-b border-[var(--border-color)] flex items-center px-4 md:px-6 gap-3 shrink-0">
      {/* Mobile menu toggle */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--border-color)]/40 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Page title */}
      <h1 className="text-lg font-semibold text-[var(--text-primary)] flex-1">{t(titleKey)}</h1>

      {/* Right cluster */}
      <div className="flex items-center gap-2">
        {/* Theme toggle */}
        <button
          onClick={cycleTheme}
          title={`Theme: ${theme}`}
          className="p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--border-color)]/40 transition-colors"
        >
          {themeIcons[theme]}
        </button>

        {/* Language toggle */}
        <button
          onClick={() => setLanguage(language === 'en' ? 'fa' : 'en')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-violet-400 transition-colors"
        >
          {language === 'en' ? '🇺🇸 EN' : '🇮🇷 FA'}
        </button>

        {/* User avatar */}
        <div className="flex items-center gap-2 ps-2 border-s border-[var(--border-color)]">
          <div className="w-8 h-8 rounded-full bg-violet-600 flex items-center justify-center text-white text-sm font-bold">
            A
          </div>
          <span className="hidden md:block text-sm font-medium text-[var(--text-primary)]">Admin</span>
        </div>
      </div>
    </header>
  )
}

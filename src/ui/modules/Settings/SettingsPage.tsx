import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { useTheme } from '../../../context/ThemeContext'
import { useLanguage } from '../../../context/LanguageContext'
import { resetSeedData } from '../../../utils/seedData'
import { lsGet } from '../../../utils/localStorage'
import type { Theme, Language } from '../../../types/common'
import { Button } from '../../components/common/Button'
import { cn } from '../../../utils/cn'

const themes: Array<{ value: Theme; icon: React.ReactNode }> = [
  {
    value: 'light',
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  },
  {
    value: 'dark',
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>,
  },
  {
    value: 'system',
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
  },
]

export default function SettingsPage() {
  const { t } = useTranslation()
  const { theme, setTheme } = useTheme()
  const { language, setLanguage } = useLanguage()
  const importRef = useRef<HTMLInputElement>(null)

  const handleExport = () => {
    const data = {
      products: lsGet('admin_products', []),
      orders: lsGet('admin_orders', []),
      customers: lsGet('admin_customers', []),
      stats: lsGet('admin_stats', {}),
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `admin-data-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    toast.success(t('settings.exportSuccess'))
  }

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => {
      try {
        const data = JSON.parse(ev.target?.result as string)
        if (data.products) localStorage.setItem('admin_products', JSON.stringify(data.products))
        if (data.orders) localStorage.setItem('admin_orders', JSON.stringify(data.orders))
        if (data.customers) localStorage.setItem('admin_customers', JSON.stringify(data.customers))
        if (data.stats) localStorage.setItem('admin_stats', JSON.stringify(data.stats))
        toast.success(t('settings.importSuccess'))
        window.location.reload()
      } catch {
        toast.error(t('settings.importError'))
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const handleReset = () => {
    if (!window.confirm(t('settings.resetConfirm'))) return
    resetSeedData()
    toast.success(t('settings.resetSuccess'))
    window.location.reload()
  }

  return (
    <div className="max-w-2xl space-y-8">
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t('settings.title')}</h1>

      {/* Appearance */}
      <section className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-color)] p-6">
        <h2 className="text-base font-semibold text-[var(--text-primary)] mb-5">{t('settings.appearance')}</h2>
        <div className="space-y-5">
          {/* Theme */}
          <div>
            <p className="text-sm font-medium text-[var(--text-secondary)] mb-3">{t('settings.theme')}</p>
            <div className="grid grid-cols-3 gap-3">
              {themes.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => setTheme(opt.value)}
                  className={cn(
                    'flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all text-sm font-medium',
                    theme === opt.value
                      ? 'border-violet-500 bg-violet-50 dark:bg-violet-950/30 text-violet-600 dark:text-violet-400'
                      : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:border-violet-300 hover:bg-violet-50/50 dark:hover:bg-violet-950/10',
                  )}
                >
                  {opt.icon}
                  {t(`settings.themeOptions.${opt.value}`)}
                </button>
              ))}
            </div>
          </div>

          {/* Language */}
          <div>
            <p className="text-sm font-medium text-[var(--text-secondary)] mb-3">{t('settings.language')}</p>
            <div className="grid grid-cols-2 gap-3">
              {(['en', 'fa'] as Language[]).map(lang => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={cn(
                    'flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all text-sm font-medium',
                    language === lang
                      ? 'border-violet-500 bg-violet-50 dark:bg-violet-950/30 text-violet-600 dark:text-violet-400'
                      : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:border-violet-300 hover:bg-violet-50/50 dark:hover:bg-violet-950/10',
                  )}
                >
                  <span className="text-xl">{lang === 'en' ? '🇺🇸' : '🇮🇷'}</span>
                  {t(`settings.languageOptions.${lang}`)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Data Management */}
      <section className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-color)] p-6">
        <h2 className="text-base font-semibold text-[var(--text-primary)] mb-5">{t('settings.data')}</h2>
        <div className="space-y-4">
          {/* Export */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-base)] border border-[var(--border-color)]">
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">{t('settings.exportData')}</p>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">{t('settings.exportDescription')}</p>
            </div>
            <Button variant="secondary" size="sm" onClick={handleExport}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
              {t('settings.exportData')}
            </Button>
          </div>

          {/* Import */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-base)] border border-[var(--border-color)]">
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">{t('settings.importData')}</p>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">{t('settings.importDescription')}</p>
            </div>
            <input ref={importRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
            <Button variant="secondary" size="sm" onClick={() => importRef.current?.click()}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
              {t('settings.importData')}
            </Button>
          </div>

          {/* Reset */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50">
            <div>
              <p className="text-sm font-medium text-red-700 dark:text-red-400">{t('settings.resetData')}</p>
              <p className="text-xs text-red-500/80 dark:text-red-500/60 mt-0.5">{t('settings.resetDescription')}</p>
            </div>
            <Button variant="danger" size="sm" onClick={handleReset}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
              {t('settings.resetData')}
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

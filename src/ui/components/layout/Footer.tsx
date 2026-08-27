import { useTranslation } from 'react-i18next'

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="shrink-0 border-t border-[var(--border-color)] bg-[var(--bg-surface)] px-4 md:px-6 py-3">
      <p className="text-xs text-[var(--text-secondary)] text-center">
        {t('footer.developedBy')}{' '}
        <a
          href="https://github.com/ParsaDokhtMohammadi"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-violet-500 hover:text-violet-400 hover:underline transition-colors"
        >
          {t('footer.author')}
        </a>
      </p>
    </footer>
  )
}

'use client'

import { useLanguage } from '../i18n/LanguageContext'
import type { Locale } from '../i18n/translations'

const locales: { code: Locale; label: string; title: string }[] = [
  { code: 'pt', label: 'PT', title: 'Português' },
  { code: 'en', label: 'EN', title: 'English' },
]

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.nav.switchLanguageLabel}
      className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-100/80 p-0.5 text-xs font-bold dark:border-white/10 dark:bg-zinc-900"
    >
      {locales.map((item) => {
        const isActive = locale === item.code

        return (
          <button
            key={item.code}
            type="button"
            title={item.title}
            aria-pressed={isActive}
            onClick={() => setLocale(item.code)}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              isActive
                ? 'bg-green-500 text-zinc-950 shadow-sm'
                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}

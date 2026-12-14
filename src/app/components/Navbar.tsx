'use client'

import { usePathname } from 'next/navigation'
import { Link } from 'next-view-transitions'
import { ThemeSwitcher } from './ThemeSwitcher'
import { LanguageSwitcher } from './LanguageSwitcher'
import { useLanguage } from '../i18n/LanguageContext'
import { useState } from 'react'

/** "Work" também fica ativo nas páginas de estudo de caso (/work/<slug>) */
function isLinkActive(href: string, pathname: string) {
  if (href === '/') return pathname === '/' || pathname.startsWith('/work')

  return pathname.startsWith(href)
}

export function NavbarHeader() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const { content, t } = useLanguage()

  const navLinks = [
    { label: t.nav.work, href: '/' },
    { label: t.nav.play, href: '/play' },
    { label: t.nav.about, href: '/about' },
    { label: t.nav.resume, href: '/resume' },
  ]

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-100 dark:border-white/5">
      <nav className="mx-auto flex max-w-[1100px] items-center justify-between px-6 py-4">
        {/* Nome */}
        <Link
          href="/"
          className="font-bold text-lg text-zinc-900 dark:text-white"
        >
          {content.profile.name}
        </Link>

        {/* Links desktop */}
        <div className="hidden items-center gap-7 sm:flex">
          {navLinks.map((link) => {
            const isActive = isLinkActive(link.href, pathname)

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors ${
                  isActive
                    ? 'font-semibold text-zinc-900 dark:text-white'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
          <div className="flex items-center gap-3 pl-1">
            <LanguageSwitcher />
            <ThemeSwitcher />
          </div>
        </div>

        {/* Mobile: language + theme + menu toggle */}
        <div className="flex items-center gap-2.5 sm:hidden">
          <LanguageSwitcher />
          <ThemeSwitcher />
          <button
            type="button"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-8 w-8 items-center justify-center text-zinc-900 dark:text-white"
          >
            {mobileOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="flex flex-col gap-4 border-t border-zinc-100 dark:border-white/5 px-6 py-6 sm:hidden bg-white dark:bg-zinc-950">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`text-base font-medium ${
                isLinkActive(link.href, pathname)
                  ? 'text-zinc-900 dark:text-white'
                  : 'text-zinc-500 dark:text-zinc-400'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}

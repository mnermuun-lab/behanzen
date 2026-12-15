'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Menu, Phone, X } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { PHONE_DISPLAY, PHONE_TEL, type Locale } from '@/lib/translations'
import { buttonPrimary } from './section-heading'
import { cn } from '@/lib/utils'

const LOCALES: { code: Locale; label: string; full: string }[] = [
  { code: 'mn', label: 'МН', full: 'Монгол' },
  { code: 'en', label: 'EN', full: 'English' },
]

export function Header() {
  const { t, locale, setLocale } = useLanguage()
  const [open, setOpen] = useState(false)

  const links = [
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#doctors', label: t.nav.doctors },
    { href: '#booking', label: t.nav.booking },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <>
      <div className="h-1 bg-gold" aria-hidden="true" />
      <div className="border-b bg-sage text-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
          <a
            href={PHONE_TEL}
            className="inline-flex min-h-11 items-center gap-2 font-medium text-heading hover:text-primary"
          >
            <Phone aria-hidden="true" className="size-4" />
            <span className="sr-only">{t.utility.phoneLabel}: </span>
            {PHONE_DISPLAY}
          </a>
          <div role="group" aria-label={t.meta.langSwitchLabel} className="flex items-center gap-1">
            {LOCALES.map((l) => (
              <button
                key={l.code}
                type="button"
                lang={l.code}
                onClick={() => setLocale(l.code)}
                aria-pressed={locale === l.code}
                aria-label={l.full}
                className={cn(
                  'min-h-11 min-w-11 rounded-full px-3 text-xs font-semibold transition-colors',
                  locale === l.code ? 'bg-primary text-primary-foreground' : 'text-heading hover:bg-card',
                )}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <a href="#top" className="flex min-h-11 items-center gap-2.5" onClick={() => setOpen(false)}>
            <Image
              src="/images/bekhanze-mark.svg"
              alt=""
              width={400}
              height={530}
              unoptimized
              className="h-11 w-auto mix-blend-multiply"
            />
            <span className="flex flex-col leading-tight">
              <span className="text-lg font-semibold text-heading">{t.brand.name}</span>
              <span className="text-xs text-muted-foreground">{t.brand.subtitle}</span>
            </span>
          </a>

          <nav aria-label={t.nav.main} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-foreground hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href="#booking" className={cn(buttonPrimary, 'hidden sm:inline-flex')}>
              {t.cta.book}
            </a>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full border text-heading lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-menu" aria-label={t.nav.main} className="border-t bg-background lg:hidden">
            <ul className="mx-auto flex max-w-6xl flex-col px-4 py-2 md:px-6">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center border-b border-border/60 text-base font-medium text-foreground hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="py-3 sm:hidden">
                <a href="#booking" onClick={() => setOpen(false)} className={cn(buttonPrimary, 'w-full')}>
                  {t.cta.book}
                </a>
              </li>
            </ul>
          </nav>
        )}
      </header>
    </>
  )
}

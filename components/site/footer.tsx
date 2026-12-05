'use client'

import Image from 'next/image'
import { Phone } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/translations'
import { services } from '@/lib/content'
import { GoldRule } from './section-heading'

export function Footer() {
  const { t, locale } = useLanguage()
  const hospitalLinks = [
    { href: '#about', label: t.nav.about },
    { href: '#doctors', label: t.nav.doctors },
    { href: '#booking', label: t.nav.booking },
    { href: '#contact', label: t.nav.contact },
  ]
  const linkClass = 'inline-flex min-h-11 items-center text-sm text-white/80 hover:text-white md:min-h-9'

  return (
    <footer className="bg-heading text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.5fr_1fr_1fr] md:px-6">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-12 shrink-0 items-center rounded-lg bg-card px-2">
              <Image
                src="/images/bekhanze-mark.svg"
                alt=""
                width={400}
                height={530}
                unoptimized
                className="h-10 w-auto"
              />
            </span>
            <div className="leading-tight">
              <p className="text-lg font-semibold">{t.brand.name}</p>
              <p className="text-xs text-white/70">{t.brand.subtitle}</p>
            </div>
          </div>
          <GoldRule className="mt-5" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/80">{t.footer.tagline}</p>
          <a href={PHONE_TEL} className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-white">
            <Phone aria-hidden="true" className="size-4 text-gold" />
            {PHONE_DISPLAY}
          </a>
        </div>

        <nav aria-labelledby="footer-hospital">
          <h2 id="footer-hospital" className="text-sm font-semibold uppercase tracking-wider text-gold">
            {t.footer.hospital}
          </h2>
          <ul className="mt-3">
            {hospitalLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={linkClass}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-services">
          <h2 id="footer-services" className="text-sm font-semibold uppercase tracking-wider text-gold">
            {t.footer.servicesCol}
          </h2>
          <ul className="mt-3">
            {services.map((s) => (
              <li key={s.id}>
                <a href="#services" className={linkClass}>
                  {s.title[locale]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-white/70 md:px-6">
          © {new Date().getFullYear()} {t.brand.name}. {t.footer.rights}
        </p>
      </div>
    </footer>
  )
}

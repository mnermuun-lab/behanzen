'use client'

import { ArrowRight, CalendarCheck, MapPin, Stethoscope } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'

const ICONS = [CalendarCheck, Stethoscope, MapPin]

export function QuickLinks() {
  const { t } = useLanguage()
  return (
    <section aria-label={t.quick.label} className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <ul className="grid gap-4 md:grid-cols-3">
        {t.quick.items.map((item, i) => {
          const Icon = ICONS[i]
          return (
            <li key={item.href}>
              <a
                href={item.href}
                className="group flex h-full items-start gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-primary"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sage text-primary">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span className="flex-1">
                  <span className="flex items-center justify-between gap-2 font-semibold text-heading">
                    {item.title}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 text-primary transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{item.text}</span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

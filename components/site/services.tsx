'use client'

import { useLanguage } from '@/components/language-provider'
import { services } from '@/lib/content'
import { SectionHeading } from './section-heading'

export function Services() {
  const { t, locale } = useLanguage()
  return (
    <section id="services" aria-labelledby="services-title" className="bg-sage">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <SectionHeading
          id="services-title"
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          intro={t.services.intro}
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ id, icon: Icon, title, description }) => (
            <li key={id} className="rounded-2xl border bg-card p-6">
              <span className="flex size-11 items-center justify-center rounded-full bg-sage text-primary">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-heading">{title[locale]}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description[locale]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

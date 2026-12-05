'use client'

import { Info } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { doctors, getInitial } from '@/lib/content'
import { SectionHeading } from './section-heading'

export function Doctors() {
  const { t, locale } = useLanguage()
  return (
    <section id="doctors" aria-labelledby="doctors-title" className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <SectionHeading id="doctors-title" eyebrow={t.doctors.eyebrow} title={t.doctors.title} />
        <p className="inline-flex w-fit items-center gap-1.5 rounded-full border bg-sage px-3 py-1 text-xs font-medium text-muted-foreground">
          <Info aria-hidden="true" className="size-3.5" />
          {t.doctors.sample}
        </p>
      </div>
      <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {doctors.map((doc) => {
          const name = doc.name[locale]
          return (
            <li key={doc.name.en} className="flex items-center gap-4 rounded-2xl border bg-card p-6">
              <span
                aria-hidden="true"
                className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary text-2xl font-semibold text-primary-foreground ring-2 ring-gold ring-offset-2 ring-offset-card"
              >
                {getInitial(name)}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-heading">{name}</h3>
                <p className="text-sm text-foreground">{doc.specialty[locale]}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {doc.yearsOfExperience} {t.doctors.yearsSuffix}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

'use client'

import Image from 'next/image'
import { Activity, Hand, HeartPulse } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { SectionHeading } from './section-heading'

const ICONS = [HeartPulse, Hand, Activity]

export function About() {
  const { t } = useLanguage()
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="relative hidden aspect-[4/5] overflow-hidden rounded-3xl border md:block">
          <Image
            src="/images/about-treatment.png"
            alt={t.about.imageAlt}
            fill
            sizes="(min-width: 1152px) 540px, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <SectionHeading id="about-title" eyebrow={t.about.eyebrow} title={t.about.title} />
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">{t.about.body}</p>
          <ul className="mt-8 flex flex-col gap-5">
            {t.about.highlights.map((h, i) => {
              const Icon = ICONS[i]
              return (
                <li key={h.title} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border bg-sage text-primary">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-heading">{h.title}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{h.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

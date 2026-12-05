'use client'

import { AlertTriangle, Clock, MapPin, Phone } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/translations'
import { SectionHeading } from './section-heading'

export function Contact() {
  const { t } = useLanguage()
  const c = t.contact
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
      <SectionHeading id="contact-title" eyebrow={c.eyebrow} title={c.title} />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <div className="flex gap-4 rounded-2xl border bg-card p-5">
            <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
            <div>
              <h3 className="font-semibold text-heading">{c.addressLabel}</h3>
              <address className="mt-1 not-italic leading-relaxed text-muted-foreground">{c.address}</address>
            </div>
          </div>

          <div className="flex gap-4 rounded-2xl border bg-card p-5">
            <Phone aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
            <div>
              <h3 className="font-semibold text-heading">{c.phoneLabel}</h3>
              <a
                href={PHONE_TEL}
                className="inline-flex min-h-11 items-center text-lg font-semibold text-primary underline-offset-4 hover:underline"
              >
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>

          <div className="flex gap-4 rounded-2xl border bg-card p-5">
            <Clock aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
            <div className="flex-1">
              <h3 className="font-semibold text-heading">{c.hoursLabel}</h3>
              <dl className="mt-2 grid grid-cols-[1fr_auto] gap-x-6 gap-y-1.5 text-sm">
                {c.hours.map((h) => (
                  <div key={h.day} className="contents">
                    <dt className="text-muted-foreground">{h.day}</dt>
                    <dd className="text-right font-medium text-foreground">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <p className="flex items-start gap-3 rounded-2xl border border-destructive/30 bg-destructive/5 p-4 text-sm font-semibold text-destructive">
            <AlertTriangle aria-hidden="true" className="size-5 shrink-0" />
            {c.emergency}
          </p>
        </div>

        <div
          role="img"
          aria-label={`${c.mapLabel}: ${c.mapNote}`}
          className="flex min-h-72 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed bg-sage p-6 text-center"
        >
          <MapPin aria-hidden="true" className="size-8 text-gold" />
          <p className="font-semibold text-heading">{c.mapLabel}</p>
          <p className="text-sm text-muted-foreground">{c.mapNote}</p>
        </div>
      </div>
    </section>
  )
}

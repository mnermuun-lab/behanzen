'use client'

import { Phone } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/translations'
import { cn } from '@/lib/utils'
import { SectionHeading, buttonPrimary } from './section-heading'

export function BookingCall() {
  const { t } = useLanguage()
  const b = t.booking
  return (
    <section id="booking" aria-labelledby="booking-title" className="bg-sage">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:px-6 md:py-24 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading id="booking-title" eyebrow={b.eyebrow} title={b.title} intro={b.intro} />
        <div className="flex w-full flex-col gap-3 rounded-3xl border bg-card p-6 md:p-8 lg:w-auto lg:min-w-80">
          <p className="text-sm font-medium text-heading">{b.callLabel}</p>
          <a href={PHONE_TEL} className={cn(buttonPrimary, 'w-full gap-2')}>
            <Phone aria-hidden="true" className="size-4" />
            {PHONE_DISPLAY}
          </a>
          <p className="text-sm leading-relaxed text-muted-foreground">{b.callNote}</p>
        </div>
      </div>
    </section>
  )
}

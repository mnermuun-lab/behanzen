'use client'

import Image from 'next/image'
import { CalendarCheck, Phone } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { PHONE_TEL } from '@/lib/translations'
import { GoldRule, buttonOutline, buttonPrimary } from './section-heading'

export function Hero() {
  const { t } = useLanguage()
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-sage">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <GoldRule />
          <h1
            id="hero-title"
            className="mt-5 text-balance text-4xl font-semibold leading-tight text-heading md:text-5xl"
          >
            {t.hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {t.hero.subtitle}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#booking" className={buttonPrimary}>
              <CalendarCheck aria-hidden="true" className="size-4" />
              {t.cta.book}
            </a>
            <a href={PHONE_TEL} className={buttonOutline}>
              <Phone aria-hidden="true" className="size-4" />
              {t.cta.call}
            </a>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <div className="relative aspect-square w-64 overflow-hidden rounded-3xl bg-card shadow-sm ring-1 ring-gold/60 sm:w-80 lg:w-96">
            <Image
              src="/images/bekhanze-logo.svg"
              alt={t.hero.imageAlt}
              fill
              priority
              unoptimized
              sizes="(min-width: 1024px) 384px, (min-width: 640px) 320px, 256px"
              className="object-contain p-6 mix-blend-multiply"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

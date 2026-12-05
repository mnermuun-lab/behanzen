'use client'

import { useRef, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { useLanguage } from '@/components/language-provider'
import { services } from '@/lib/content'
import { SectionHeading, buttonPrimary, buttonOutline } from './section-heading'
import { cn } from '@/lib/utils'

type Fields = { name: string; phone: string; service: string; date: string; notes: string }
type FieldErrors = Partial<Record<'name' | 'phone' | 'service' | 'date', boolean>>

const EMPTY: Fields = { name: '', phone: '', service: '', date: '', notes: '' }

function todayISO() {
  const d = new Date()
  const off = d.getTimezoneOffset()
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10)
}

function validate(f: Fields): FieldErrors {
  const errors: FieldErrors = {}
  if (f.name.trim().length < 2) errors.name = true
  if (!/^\d{8}$/.test(f.phone.trim())) errors.phone = true
  if (!f.service) errors.service = true
  if (!f.date || f.date < todayISO()) errors.date = true
  return errors
}

const inputBase =
  'mt-1.5 block min-h-11 w-full rounded-xl border bg-card px-4 py-2.5 text-base text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1'

export function BookingForm() {
  const { t, locale } = useLanguage()
  const b = t.booking
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [minDate] = useState(todayISO)
  const successRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const update = (key: keyof Fields) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const value = e.target.value
    setFields((prev) => ({ ...prev, [key]: value }))
    if (key in errors) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const result = validate(fields)
    setErrors(result)
    const firstInvalid = (Object.keys(result) as (keyof FieldErrors)[]).find((k) => result[k])
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#booking-${firstInvalid}`)?.focus()
      return
    }
    setSubmitted(true)
    requestAnimationFrame(() => successRef.current?.focus())
  }

  const reset = () => {
    setFields(EMPTY)
    setErrors({})
    setSubmitted(false)
  }

  const errorText = (key: keyof FieldErrors) =>
    errors[key] ? (
      <p id={`booking-${key}-error`} role="alert" className="mt-1.5 text-sm font-medium text-destructive">
        {b.errors[key]}
      </p>
    ) : null

  const fieldProps = (key: keyof FieldErrors) => ({
    id: `booking-${key}`,
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `booking-${key}-error` : undefined,
    className: cn(inputBase, errors[key] && 'border-destructive'),
  })

  return (
    <section id="booking" aria-labelledby="booking-title" className="bg-sage">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading id="booking-title" eyebrow={b.eyebrow} title={b.title} intro={b.intro} />

        <div className="rounded-3xl border bg-card p-6 md:p-8">
          {submitted ? (
            <div
              ref={successRef}
              tabIndex={-1}
              role="status"
              className="flex flex-col items-center py-8 text-center focus:outline-none"
            >
              <CheckCircle2 aria-hidden="true" className="size-14 text-primary" />
              <p className="mt-4 text-2xl font-semibold text-heading">{b.successTitle}</p>
              <p className="mt-2 max-w-sm text-pretty leading-relaxed text-muted-foreground">{b.successBody}</p>
              <button type="button" onClick={reset} className={cn(buttonOutline, 'mt-6')}>
                {b.again}
              </button>
            </div>
          ) : (
            <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="booking-name" className="text-sm font-medium text-heading">
                  {b.name}
                </label>
                <input
                  {...fieldProps('name')}
                  type="text"
                  autoComplete="name"
                  placeholder={b.namePlaceholder}
                  value={fields.name}
                  onChange={update('name')}
                />
                {errorText('name')}
              </div>

              <div>
                <label htmlFor="booking-phone" className="text-sm font-medium text-heading">
                  {b.phone}
                </label>
                <input
                  {...fieldProps('phone')}
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={8}
                  placeholder={b.phonePlaceholder}
                  value={fields.phone}
                  onChange={update('phone')}
                />
                {errorText('phone')}
              </div>

              <div>
                <label htmlFor="booking-date" className="text-sm font-medium text-heading">
                  {b.date}
                </label>
                <input
                  {...fieldProps('date')}
                  type="date"
                  min={minDate}
                  suppressHydrationWarning
                  value={fields.date}
                  onChange={update('date')}
                />
                {errorText('date')}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="booking-service" className="text-sm font-medium text-heading">
                  {b.service}
                </label>
                <select {...fieldProps('service')} value={fields.service} onChange={update('service')}>
                  <option value="">{b.servicePlaceholder}</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title[locale]}
                    </option>
                  ))}
                </select>
                {errorText('service')}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="booking-notes" className="text-sm font-medium text-heading">
                  {b.notes} <span className="font-normal text-muted-foreground">({b.optional})</span>
                </label>
                <textarea
                  id="booking-notes"
                  rows={4}
                  placeholder={b.notesPlaceholder}
                  value={fields.notes}
                  onChange={update('notes')}
                  className={cn(inputBase, 'resize-y')}
                />
              </div>

              <div className="sm:col-span-2">
                <button type="submit" className={cn(buttonPrimary, 'w-full sm:w-auto')}>
                  {b.submit}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

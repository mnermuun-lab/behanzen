import { Leaf } from 'lucide-react'
import { cn } from '@/lib/utils'

export function GoldRule({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn('block h-0.5 w-12 rounded-full bg-gold', className)} />
}

export function LeafMark({ className }: { className?: string }) {
  return <Leaf aria-hidden="true" className={cn('size-5 text-gold', className)} strokeWidth={2} />
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  center = false,
}: {
  id?: string
  eyebrow: string
  title: string
  intro?: string
  center?: boolean
}) {
  return (
    <div className={cn('max-w-2xl', center && 'mx-auto text-center')}>
      <p className="text-sm font-semibold uppercase tracking-wider text-primary">{eyebrow}</p>
      <h2 id={id} className="mt-2 text-balance text-3xl font-semibold leading-tight text-heading md:text-4xl">
        {title}
      </h2>
      <GoldRule className={cn('mt-4', center && 'mx-auto')} />
      {intro && <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{intro}</p>}
    </div>
  )
}

export const buttonPrimary =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover'

export const buttonOutline =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary bg-card px-6 text-sm font-semibold text-primary transition-colors hover:bg-sage'

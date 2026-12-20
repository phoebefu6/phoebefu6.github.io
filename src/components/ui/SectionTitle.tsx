import { Reveal } from './Reveal'

interface SectionTitleProps {
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}

/** Heading + the signature gradient bar (reference move). No kicker, no section numbers. */
export function SectionTitle({ title, subtitle, align = 'left' }: SectionTitleProps) {
  const center = align === 'center'
  return (
    <Reveal className={`max-w-2xl mb-12 md:mb-14 ${center ? 'text-center mx-auto' : ''}`}>
      <h2 className="section-headline text-ink">{title}</h2>
      <span className={`spark-bar ${center ? 'mx-auto' : ''}`} aria-hidden />
      {subtitle && <p className="mt-5 text-base md:text-lg text-muted leading-relaxed">{subtitle}</p>}
    </Reveal>
  )
}

import { Reveal } from './Reveal'
import { Duo } from './Duo'

interface SectionTitleProps {
  title: string
  subtitle?: string
  /** Picture icon name from ui/Duo.tsx, shown beside the heading. */
  icon?: string
  align?: 'left' | 'center'
}

/** Heading + the signature gradient bar (reference move). No kicker, no section numbers. */
export function SectionTitle({ title, subtitle, icon, align = 'left' }: SectionTitleProps) {
  const center = align === 'center'
  return (
    <Reveal className={`max-w-2xl mb-12 md:mb-14 ${center ? 'text-center mx-auto' : ''}`}>
      <div className={`flex gap-4 ${center ? 'flex-col items-center' : 'items-start'}`}>
        {icon && <Duo name={icon} size={52} />}
        <div className="min-w-0">
          <h2 className="section-headline text-ink">{title}</h2>
          <span className={`spark-bar ${center ? 'mx-auto' : ''}`} aria-hidden />
        </div>
      </div>
      {subtitle && <p className="mt-5 text-base md:text-lg text-muted leading-relaxed">{subtitle}</p>}
    </Reveal>
  )
}

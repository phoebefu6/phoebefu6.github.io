import { ArrowRight, Crown, UserRound, GraduationCap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Stagger, StaggerItem } from './ui/Reveal'
import { track } from '../lib/track'

/** Three readers, three doors - each visitor picks their path right under the hero. */
const paths: { id: string; icon: LucideIcon; who: string; line: string; cta: string; href: string }[] = [
  {
    id: 'fractional',
    icon: Crown,
    who: 'Need data & AI leadership, part-time?',
    line: 'A fractional CDAIO who owns the agenda 2-4 days a month.',
    cta: 'See services',
    href: '#services',
  },
  {
    id: 'hiring',
    icon: UserRound,
    who: 'Hiring a Head of Data or AI?',
    line: '12 years building and leading data and AI teams, 0 to 30+.',
    cta: 'Read my background',
    href: '#about',
  },
  {
    id: 'learn',
    icon: GraduationCap,
    who: 'Want to learn data & AI?',
    line: 'Free courses, data skills and visual explainers, all open.',
    cta: 'Explore the courses',
    href: '#products',
  },
]

export function Pathways() {
  return (
    <section id="paths" aria-label="Choose your path" className="relative border-y border-line bg-tint py-12 md:py-16">
      <div className="mx-auto max-w-[1700px] px-6 lg:px-12">
        <Stagger className="grid gap-5 md:grid-cols-3">
          {paths.map((p) => (
            <StaggerItem key={p.id}>
              <a
                href={p.href}
                onClick={() => track(`path-${p.id}`)}
                className="card group flex h-full flex-col p-6"
              >
                <span className="grid h-10 w-10 place-items-center rounded-[2px] bg-tint-deep text-accent">
                  <p.icon size={18} />
                </span>
                <p className="mt-4 text-base font-semibold tracking-tight text-ink">{p.who}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.line}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 text-[13px] font-semibold text-accent">
                  {p.cta}
                  <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

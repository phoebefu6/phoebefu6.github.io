import { ArrowRight } from 'lucide-react'
import { Duo, duoTones } from './ui/Duo'
import { Stagger, StaggerItem } from './ui/Reveal'
import { track } from '../lib/track'
import { hued } from '../lib/hue'

/** Three readers, three doors - each visitor picks their path right under the hero. */
const paths: { id: string; icon: string; tag: string; who: string; line: string; cta: string; href: string }[] = [
  {
    id: 'fractional',
    icon: 'Crown',
    tag: 'Leaders',
    who: 'Need data & AI leadership, part-time?',
    line: 'A fractional CDAIO who owns the agenda 2-4 days a month.',
    cta: 'See services',
    href: '#services',
  },
  {
    id: 'hiring',
    icon: 'UserFocus',
    tag: 'Hiring',
    who: 'Hiring a Head of Data or AI?',
    line: '12 years building and leading data and AI teams, 0 to 30+.',
    cta: 'Read my background',
    href: '#about',
  },
  {
    id: 'learn',
    icon: 'GraduationCap',
    tag: 'Learners',
    who: 'Want to learn data & AI?',
    line: 'Free courses, data skills and visual explainers, all open.',
    cta: 'Open the library',
    href: '#products',
  },
]

export function Pathways() {
  return (
    <section id="paths" aria-label="Choose your path" className="relative px-6 lg:px-10">
      <div className="notice mx-auto max-w-[1240px] p-4 md:p-5">
        <Stagger className="grid gap-3 md:grid-cols-3">
          {paths.map((p, i) => (
            <StaggerItem key={p.id}>
              <a href={p.href} onClick={() => track(`path-${p.id}`)} className="card spot group flex h-full items-start gap-4 p-5">
                <Duo name={p.icon} tone={duoTones[i % 3]} size={52} />
                <span className="flex flex-1 flex-col">
                  <span className="chip self-start" style={hued(p.tag)}>{p.tag}</span>
                  <span className="mt-2 text-[15px] font-semibold leading-snug text-ink">{p.who}</span>
                  <span className="mt-1 text-sm leading-relaxed text-muted">{p.line}</span>
                  <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-accent">
                    {p.cta}
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

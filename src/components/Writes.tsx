import { ArrowUpRight } from 'lucide-react'
import { SectionTitle } from './ui/SectionTitle'
import { Stagger, StaggerItem } from './ui/Reveal'
import { LinkedinIcon } from './ui/BrandIcons'
import { writeSeries } from '../data/writes'
import { profile } from '../data/profile'
import { hued } from '../lib/hue'
import { Duo, duoTones } from './ui/Duo'

const seriesIcon: Record<string, string> = {
  'ai-in-the-wild': 'Binoculars',
  'data-decode': 'ChartPieSlice',
  'cdaio-friday': 'Crown',
}

/** The writing week as a calendar strip: one column per posting day. */
export function Writes() {
  return (
    <section id="writes" className="relative bg-tint py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <SectionTitle
          icon="PenNib"
          title="Three series, every week, on LinkedIn"
          subtitle="Real deployments on Monday. Concepts decoded on Wednesday. Leadership on Friday."
        />

        <Stagger className="grid gap-4 md:grid-cols-3">
          {writeSeries.map((s, i) => (
            <StaggerItem key={s.id} className="h-full">
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="card spot group flex h-full flex-col overflow-hidden">
                <div className="flex items-center justify-between px-6 py-3" style={{ ...hued(s.day), background: 'hsl(var(--h) 86% 95%)' }}>
                  <span className="font-display text-sm font-semibold" style={{ color: 'hsl(var(--h) 45% 30%)' }}>{s.day}</span>
                  <span className="text-[12px] font-medium" style={{ color: 'hsl(var(--h) 45% 30%)' }}>{s.format}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3.5">
                    <Duo name={seriesIcon[s.id] ?? 'PenNib'} tone={duoTones[i % 3]} size={48} />
                    <h3 className="text-xl font-semibold tracking-tight text-ink group-hover:text-accent transition-colors">{s.name}</h3>
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{s.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {s.topics.map((t) => (
                      <span key={t} className="chip" style={hued(t)}>{t}</span>
                    ))}
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 border-t border-line pt-4 text-[13px] font-semibold text-accent">
                    <LinkedinIcon size={14} />
                    Read on LinkedIn
                    <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

import { Crown, Compass, Database, TrendingUp, Presentation, GraduationCap, Box, Blocks, ArrowRight, Check } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { SectionTitle } from './ui/SectionTitle'
import { Reveal } from './ui/Reveal'
import { services } from '../data/services'
import { primaryCta } from '../data/profile'
import { track } from '../lib/track'
import { hued } from '../lib/hue'

const featured = services.filter((s) => s.featured)
const others = services.filter((s) => !s.featured)

const icons: Record<string, LucideIcon> = { Crown, Compass, Database, TrendingUp, Presentation, GraduationCap, Box, Blocks }

/** Each service is one wide row: what it is, what you get, how it runs. */
export function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <SectionTitle
          title="How we can work together"
          subtitle="Built on 12 years of doing the work - not borrowed frameworks."
        />

        <div className="space-y-4">
          {featured.map((s, i) => {
            const Icon = icons[s.icon] ?? Box
            return (
              <Reveal key={s.id} delay={i * 0.06}>
                <article className="card lift grid gap-6 p-6 md:p-8 lg:grid-cols-[1.1fr_1fr_1fr] lg:gap-10">
                  <div>
                    <span className="grid h-11 w-11 place-items-center rounded-[12px] bg-tint-deep text-accent">
                      <Icon size={20} />
                    </span>
                    <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">{s.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.overview}</p>
                  </div>

                  <div>
                    <p className="facet-head">What you get</p>
                    <ul className="space-y-2">
                      {s.outcomes.map((o) => (
                        <li key={o} className="flex gap-2.5 text-sm leading-relaxed text-ink">
                          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-tint-deep text-accent">
                            <Check size={12} strokeWidth={3} />
                          </span>
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col">
                    <p className="facet-head">How it runs</p>
                    <ol className="flex flex-wrap gap-1.5">
                      {s.process.map((step, n) => (
                        <li key={step} className="chip" style={hued(step)}>
                          <span className="tabular-nums opacity-70">{n + 1}</span> {step}
                        </li>
                      ))}
                    </ol>
                    <a
                      href={primaryCta.href}
                      {...(primaryCta.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                      onClick={() => track(`service-${s.id}`)}
                      className="group mt-auto inline-flex items-center gap-1 pt-5 text-[13px] font-semibold text-accent hover:text-accent-deep transition-colors"
                    >
                      Curious? Let's talk on LinkedIn <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        {others.length > 0 && (
          <Reveal>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-sm font-semibold text-ink">Also available</span>
              {others.map((s) => (
                <span key={s.id} className="chip plain">{s.name}</span>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}

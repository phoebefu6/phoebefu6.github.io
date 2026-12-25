import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { Duo } from './ui/Duo'
import { SectionTitle } from './ui/SectionTitle'
import { Reveal } from './ui/Reveal'
import { services, type Service } from '../data/services'
import { primaryCta } from '../data/profile'
import { track } from '../lib/track'
import { hued } from '../lib/hue'

const others = services.filter((s) => !s.featured)

/**
 * The services told as the crossing in the hero sketch: each featured service is
 * one stretch of the bridge from demo to production. On wide screens the rail pins
 * and the stretch advances as you scroll; on phones and with reduced motion it is a
 * plain stacked list - the story never depends on the animation.
 */
const stages: { serviceId: string; step: string; question: string }[] = [
  { serviceId: 'ai-strategy', step: 'The demo works', question: 'Which use cases are worth carrying across?' },
  { serviceId: 'fractional-cdaio', step: 'Trusted data and guardrails', question: 'Who owns the data, the risk and the roadmap?' },
  { serviceId: 'executive-workshops', step: 'People use it', question: 'Does the leadership team know what to ask for?' },
]
const byId = new Map(services.map((s) => [s.id, s]))
const story = stages.map((st) => ({ ...st, service: byId.get(st.serviceId) as Service })).filter((s) => s.service)
const railStops = [...story.map((s) => s.step), 'In production']
/** One picture per stop on the crossing, same order as railStops. */
const railIcons = ['Lightbulb', 'ShieldCheck', 'UsersThree', 'RocketLaunch']

function ServiceBody({ s }: { s: Service }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
      <div>
        <h3 className="flex items-center gap-4 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
          <Duo name={s.icon} size={56} />
          {s.name}
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.overview}</p>
        <a
          href={primaryCta.href}
          {...(primaryCta.external ? { target: '_blank', rel: 'noreferrer' } : {})}
          onClick={() => track(`service-${s.id}`)}
          className="group mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-accent hover:text-accent-deep transition-colors"
        >
          Curious? Let's talk on LinkedIn <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
        </a>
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
        <p className="facet-head">How it runs</p>
        <ol className="flex flex-wrap gap-1.5">
          {s.process.map((step, n) => (
            <li key={step} className="chip" style={hued(step)}>
              <span className="tabular-nums opacity-70">{n + 1}</span> {step}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

/** The crossing: four stops on a hand-drawn-feeling line, filled to the current stretch. */
function Rail({ fill, active }: { fill: number | ReturnType<typeof useSpring>; active: number }) {
  return (
    <div className="relative px-2">
      <div className="absolute left-[calc(12.5%)] right-[calc(12.5%)] top-[19px] h-[3px] rounded-full bg-line" aria-hidden />
      <motion.div
        className="absolute left-[calc(12.5%)] top-[19px] h-[3px] origin-left rounded-full"
        style={{ right: 'calc(12.5%)', scaleX: fill, background: 'var(--spark)' }}
        aria-hidden
      />
      <ol className="relative grid grid-cols-4">
        {railStops.map((label, i) => {
          const reached = i <= active
          return (
            <li key={label} className="flex flex-col items-center text-center">
              <span className={`rail-stop ${reached ? 'on' : ''} ${i === active ? 'now' : ''}`}>
                <Duo name={railIcons[i]} size={22} bare className="!text-current" />
                <span className="sr-only">Stop {i + 1}</span>
              </span>
              <span className={`hand mt-2 text-[19px] leading-tight ${reached ? 'text-accent' : 'text-muted'}`}>{label}</span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function PinnedStory() {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setActive(Math.min(story.length - 1, Math.floor(p * story.length * 0.999)))
  })
  const cur = story[active]

  return (
    <div ref={ref} style={{ height: `${story.length * 90 + 30}vh` }} className="relative">
      <div className="sticky top-[72px] flex flex-col gap-6 pt-4 pb-6">
        <Rail fill={fill} active={active} />
        <div className="tile spot relative min-h-[380px] overflow-hidden p-8 md:p-10">
          {/* Content swaps at once; the entrance is CSS only, so a stalled animation can never leave the old card showing. */}
          <div key={cur.serviceId} className="story-in">
              <p className="mb-5 flex flex-wrap items-center gap-2">
                <span className="chip solid">Stretch {active + 1} of {story.length}</span>
                <span className="text-sm font-medium text-muted">{cur.question}</span>
              </p>
              <ServiceBody s={cur.service} />
          </div>
        </div>
      </div>
    </div>
  )
}

function StackedStory() {
  return (
    <ol className="space-y-4">
      {story.map((st, i) => (
        <Reveal key={st.serviceId} delay={i * 0.05}>
          <li className="tile spot p-6 md:p-8">
            <p className="mb-4 flex flex-wrap items-center gap-2">
              <span className="chip solid">{i + 1}. {st.step}</span>
              <span className="text-sm text-muted">{st.question}</span>
            </p>
            <ServiceBody s={st.service} />
          </li>
        </Reveal>
      ))}
    </ol>
  )
}

export function Services() {
  const reduce = useReducedMotion()
  const [wide] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches)
  const pin = wide && !reduce

  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <SectionTitle
          icon="Handshake"
          title="How we can work together"
          subtitle="Three stretches of the same bridge: from a demo that works to AI people use. Built on 12 years of doing the work."
        />

        {pin ? <PinnedStory /> : <StackedStory />}

        {others.length > 0 && (
          <Reveal>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-sm font-semibold text-ink">Also available</span>
              {others.map((s) => (
                <span key={s.id} className="chip plain gap-1.5"><Duo name={s.icon} size={16} bare />{s.name}</span>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}

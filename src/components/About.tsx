import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { SectionTitle } from './ui/SectionTitle'
import { Reveal } from './ui/Reveal'
import { Counter } from './ui/Counter'
import { profile, stats, education, certifications } from '../data/profile'
import { experience } from '../data/experience'
import { GraduationCap, Award } from 'lucide-react'
import { hued } from '../lib/hue'

export function About() {
  const line = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: line, offset: ['start 70%', 'end 60%'] })
  const drawn = useSpring(scrollYProgress, { stiffness: 140, damping: 28 })
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <SectionTitle icon="UserFocus" title="A data & AI leader who gets it to production" subtitle={profile.philosophy} />

        {/* One hairline strip of numbers - not a wall of stat cards */}
        <Reveal>
          <dl className="grid grid-cols-2 gap-y-6 rounded-[16px] border border-line bg-paper py-6 sm:grid-cols-3 lg:grid-cols-6">
            {stats.map((s, i) => (
              <div key={s.label} className={`flex flex-col px-6 ${i > 0 ? 'lg:border-l lg:border-line' : ''}`}>
                <dt className="order-2 mt-1 text-[13px] leading-snug text-muted">{s.label}</dt>
                <dd className="font-display text-3xl font-semibold tracking-tight text-accent tabular-nums">
                  <Counter value={s.value} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[340px_1fr]">
          {/* Left rail - sticks while the timeline scrolls, like the reference's facet sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Reveal>
              <div className="relative mx-auto aspect-[4/5] max-w-[340px] overflow-hidden rounded-[18px] bg-tint lg:mx-0">
                <div className="absolute inset-0 grid place-items-center" aria-hidden>
                  <span className="font-display text-[120px] font-bold text-accent/10 select-none">pf</span>
                </div>
                <img
                  src="/profile-photo.jpg"
                  alt="Phoebe Fu"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                />
                <div className="absolute inset-x-3 bottom-3 rounded-[12px] bg-paper/95 px-4 py-3 backdrop-blur">
                  <p className="font-display text-base font-semibold text-ink">{profile.fullName}</p>
                  <p className="text-[13px] text-muted">{profile.role}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="mt-8">
              <p className="facet-head">Areas of expertise</p>
              <div className="flex flex-wrap gap-1.5">
                {profile.expertise.map((e) => (
                  <span key={e} className="chip" style={hued(e)}>{e}</span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.15} className="mt-8 space-y-3">
              {education.map((ed) => (
                <div key={ed.degree} className="flex gap-3">
                  <GraduationCap size={18} className="mt-0.5 shrink-0 text-accent" />
                  <div>
                    <p className="text-sm font-medium text-ink">{ed.degree}</p>
                    <p className="text-[13px] text-muted">
                      {ed.school} · {ed.year}{ed.note && <> · <span className="peach-mark font-semibold text-ink">{ed.note}</span></>}
                    </p>
                  </div>
                </div>
              ))}
              <div className="flex gap-3">
                <Award size={18} className="mt-0.5 shrink-0 text-accent" />
                <p className="text-[13px] leading-relaxed text-muted">{certifications.join(' · ')}</p>
              </div>
            </Reveal>
          </aside>

          {/* Timeline as a stack of cards */}
          <div>
            <p className="facet-head">Experience</p>
            <ol ref={line} className="relative mt-3 space-y-3 before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-px before:bg-line">
              {/* The career line draws itself as you read down it */}
              <motion.span aria-hidden className="absolute left-[18px] top-4 bottom-4 w-[3px] origin-top rounded-full" style={{ scaleY: drawn, background: 'linear-gradient(#433a8e, #9fa1f8)' }} />
              {experience.map((job, i) => (
                <Reveal key={job.company} delay={Math.min(i * 0.04, 0.2)}>
                  <li className="relative pl-12">
                    <span className="absolute left-[12px] top-6 h-[15px] w-[15px] rounded-full border-[3px] border-paper bg-accent shadow-[0_0_0_1px_#9fa1f8]" aria-hidden />
                    <div className="card lift p-5 md:p-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="text-lg font-semibold text-ink">{job.company}</h3>
                        <span className="chip plain tabular-nums">{job.period}</span>
                      </div>
                      <p className="mt-0.5 text-sm font-medium text-accent">{job.role}</p>
                      <ul className="mt-3 space-y-1.5">
                        {job.highlights.map((h) => (
                          <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                            <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-peri" />
                            {h}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {job.tools.map((t) => (
                          <span key={t} className="chip" style={hued(t)}>{t}</span>
                        ))}
                      </div>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

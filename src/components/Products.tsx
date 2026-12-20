import { useEffect, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import {
  ArrowUpRight, X, Layers, GraduationCap, PackageCheck, Palette, Star,
  Database, Cpu, Briefcase, LineChart, ShieldCheck, Wrench, Compass, BookOpen,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { SectionTitle } from './ui/SectionTitle'
import { StatusBadge } from './ui/StatusBadge'
import { GithubIcon } from './ui/BrandIcons'
import { projects, shelves, courseHubLink, liveCourseTotal } from '../data/projects'
import type { Project } from '../data/projects'
import { hued } from '../lib/hue'

const icons: Record<string, LucideIcon> = {
  Layers, GraduationCap, PackageCheck, Palette, Star, Database, Cpu,
  Briefcase, LineChart, ShieldCheck, Wrench, Compass, BookOpen,
}

type View = 'all' | 'products' | 'courses'

const spring = { type: 'spring', stiffness: 380, damping: 34 } as const

/** The library: a sticky facet rail on the left, a filtered shelf on the right (reference layout). */
export function Products() {
  const [selected, setSelected] = useState<Project | null>(null)
  const [view, setView] = useState<View>('all')

  const facets: { id: View; label: string; n: number }[] = [
    { id: 'all', label: 'Everything', n: projects.length + liveCourseTotal },
    { id: 'products', label: 'Products', n: projects.length },
    { id: 'courses', label: 'Courses', n: liveCourseTotal },
  ]
  const showProducts = view !== 'courses'
  const showCourses = view !== 'products'
  const reduce = useReducedMotion()

  // Esc closes the open card; the palette can also open a product by id.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelected(null) }
    const onOpen = (e: Event) => {
      const p = projects.find((x) => x.id === (e as CustomEvent<string>).detail)
      if (p) { setView('all'); setSelected(p) }
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('open-product', onOpen)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('open-product', onOpen) }
  }, [])

  return (
    <section id="products" className="relative bg-tint py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <SectionTitle
          title="The library: things I built and shipped"
          subtitle="Everything here is live and free - products on GitHub, courses on the Learn with Phoebe shelf."
        />

        <div className="grid gap-8 lg:grid-cols-[250px_1fr]">
          <nav aria-label="Filter the library" className="lg:sticky lg:top-24 lg:self-start">
            <p className="facet-head">Show</p>
            <div className="flex flex-wrap gap-1 lg:flex-col">
              {facets.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setView(f.id)}
                  aria-pressed={view === f.id}
                  className={`facet w-auto lg:w-full ${view === f.id ? 'on' : ''}`}
                >
                  {f.label} <span className="n">{f.n}</span>
                </button>
              ))}
            </div>
            <p className="facet-head hidden lg:block">Course shelves</p>
            <div className="hidden lg:flex lg:flex-col lg:gap-0.5">
              {shelves.map((s) => (
                <a key={s.id} href={courseHubLink} target="_blank" rel="noreferrer" className="facet">
                  <span className="flex min-w-0 flex-1 items-center gap-2.5">
                    <span className="dot" style={hued(s.name)} />
                    <span className="leading-snug">{s.name}</span>
                  </span>
                  <span className="n">{s.liveCount}</span>
                </a>
              ))}
            </div>
          </nav>

          <LayoutGroup>
          <div className="min-w-0">
            <AnimatePresence mode="popLayout">
            {showProducts && (
              <motion.div key="products" layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={spring}>
                <h3 className="mb-4 flex items-baseline gap-3 text-lg font-semibold text-ink">
                  Products <span className="text-sm font-normal text-muted">{projects.length} live</span>
                </h3>
                <motion.div layout className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {projects.map((p) => {
                    const Icon = icons[p.icon] ?? Layers
                    return (
                      <motion.button
                        layout
                        layoutId={reduce ? undefined : `card-${p.id}`}
                        key={p.id}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={spring}
                        onClick={() => setSelected(p)}
                        className="card spot group flex h-full w-full flex-col p-6 text-left"
                        style={{ borderRadius: 14 }}
                      >
                          <div className="flex items-start justify-between gap-3">
                            <span className="grid h-11 w-11 place-items-center rounded-[12px] text-accent" style={{ background: p.peach ? '#f5d3e6' : '#e3e4fd' }}>
                              <Icon size={20} />
                            </span>
                            <StatusBadge status={p.status} />
                          </div>
                          <h4 className="mt-5 text-lg font-semibold tracking-tight text-ink group-hover:text-accent transition-colors">
                            {p.name}
                          </h4>
                          <p className="mt-1 text-sm font-medium text-accent">{p.tagline}</p>
                          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {p.tech.map((t) => (
                              <span key={t} className="chip" style={hued(t)}>{t}</span>
                            ))}
                          </div>
                          <span className="mt-4 inline-flex items-center gap-1 border-t border-line pt-3 text-[13px] font-semibold text-accent">
                            Open in place <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                      </motion.button>
                    )
                  })}
                </motion.div>
              </motion.div>
            )}
            </AnimatePresence>

            <AnimatePresence mode="popLayout">
            {showCourses && (
              <motion.div key="courses" layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={spring}>
                <h3 className={`mb-4 flex items-baseline gap-3 text-lg font-semibold text-ink ${showProducts ? 'mt-12' : ''}`}>
                  Learn with Phoebe <span className="text-sm font-normal text-muted">{liveCourseTotal} live courses on {shelves.length} shelves</span>
                </h3>
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {shelves.map((s) => {
                    const Icon = icons[s.icon] ?? GraduationCap
                    return (
                      <div key={s.id} className="h-full">
                        <a href={courseHubLink} target="_blank" rel="noreferrer" className="card spot group flex h-full items-start gap-3.5 p-4" style={hued(s.name)}>
                          <span className="hue-well grid h-9 w-9 shrink-0 place-items-center rounded-[10px]">
                            <Icon size={17} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-baseline justify-between gap-2">
                              <span className="font-display text-[15px] font-semibold leading-snug text-ink group-hover:text-accent transition-colors">{s.name}</span>
                              <span className="chip shrink-0 tabular-nums" style={hued(s.name)}>{s.liveCount}</span>
                            </span>
                            <span className="mt-1 block text-[13px] leading-snug text-muted">{s.samples}</span>
                          </span>
                        </a>
                      </div>
                    )
                  })}
                  <div className="h-full">
                    <a href={courseHubLink} target="_blank" rel="noreferrer" className="card group flex h-full items-center justify-between gap-3 p-4" style={{ background: 'linear-gradient(104deg, #e3e4fd, #eaf4fe)' }}>
                      <span>
                        <span className="block font-display text-[15px] font-semibold text-accent">Browse all {liveCourseTotal} courses</span>
                        <span className="mt-0.5 block text-[13px] text-ink/80">The course shelf - free and open</span>
                      </span>
                      <ArrowUpRight size={18} className="shrink-0 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
            </AnimatePresence>
          </div>
          </LayoutGroup>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            key="scrim"
            className="fixed inset-0 z-[90] grid place-items-center p-4 md:p-8"
            style={{ background: 'rgba(245, 245, 250, 0.82)', backdropFilter: 'blur(6px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              layoutId={reduce ? undefined : `card-${selected.id}`}
              transition={spring}
              role="dialog"
              aria-modal="true"
              aria-label={selected.name}
              onClick={(e) => e.stopPropagation()}
              className="thin-scroll relative max-h-[86vh] w-full max-w-[760px] overflow-y-auto border border-line bg-paper p-7 shadow-[0_30px_80px_-30px_rgba(67,58,142,0.45)] md:p-10"
              style={{ borderRadius: 22 }}
            >
              <button onClick={() => setSelected(null)} aria-label="Close" autoFocus
                className="absolute right-4 top-4 rounded-full border border-line p-2 text-muted hover:text-accent">
                <X size={16} />
              </button>
              <div className="flex flex-wrap items-center gap-2 pr-10">
                <StatusBadge status={selected.status} />
                {selected.tech.map((t) => (
                  <span key={t} className="chip" style={hued(t)}>{t}</span>
                ))}
              </div>
              <h3 className="mt-4 text-2xl md:text-3xl font-semibold tracking-tight text-ink">{selected.name}</h3>
              <p className="mt-1 font-medium text-accent">{selected.tagline}</p>
              <span className="spark-bar" aria-hidden />
              <div className="prose-doc mt-4">
                <ReactMarkdown>{selected.detail}</ReactMarkdown>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {selected.link && (
                  <a href={selected.link} target="_blank" rel="noreferrer" className="btn btn-primary">
                    Visit live site <ArrowUpRight size={14} />
                  </a>
                )}
                <a href={selected.repo} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  <GithubIcon size={15} /> View code
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

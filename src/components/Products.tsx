import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import {
  ArrowUpRight, Layers, GraduationCap, PackageCheck, Palette, Star,
  Database, Cpu, Briefcase, LineChart, ShieldCheck, Wrench, Compass, BookOpen,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { SectionTitle } from './ui/SectionTitle'
import { Stagger, StaggerItem } from './ui/Reveal'
import { StatusBadge } from './ui/StatusBadge'
import { Modal } from './ui/Modal'
import { GithubIcon } from './ui/BrandIcons'
import { projects, shelves, courseHubLink, liveCourseTotal } from '../data/projects'
import type { Project } from '../data/projects'
import { hued } from '../lib/hue'

const icons: Record<string, LucideIcon> = {
  Layers, GraduationCap, PackageCheck, Palette, Star, Database, Cpu,
  Briefcase, LineChart, ShieldCheck, Wrench, Compass, BookOpen,
}

type View = 'all' | 'products' | 'courses'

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

          <div className="min-w-0">
            {showProducts && (
              <>
                <h3 className="mb-4 flex items-baseline gap-3 text-lg font-semibold text-ink">
                  Products <span className="text-sm font-normal text-muted">{projects.length} live</span>
                </h3>
                <Stagger className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {projects.map((p) => {
                    const Icon = icons[p.icon] ?? Layers
                    return (
                      <StaggerItem key={p.id} className="h-full">
                        <button onClick={() => setSelected(p)} className="card group flex h-full w-full flex-col p-6 text-left">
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
                            View details <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </button>
                      </StaggerItem>
                    )
                  })}
                </Stagger>
              </>
            )}

            {showCourses && (
              <>
                <h3 className={`mb-4 flex items-baseline gap-3 text-lg font-semibold text-ink ${showProducts ? 'mt-12' : ''}`}>
                  Learn with Phoebe <span className="text-sm font-normal text-muted">{liveCourseTotal} live courses on {shelves.length} shelves</span>
                </h3>
                <Stagger className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {shelves.map((s) => {
                    const Icon = icons[s.icon] ?? GraduationCap
                    return (
                      <StaggerItem key={s.id} className="h-full">
                        <a href={courseHubLink} target="_blank" rel="noreferrer" className="card group flex h-full items-start gap-3.5 p-4" style={hued(s.name)}>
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
                      </StaggerItem>
                    )
                  })}
                  <StaggerItem className="h-full">
                    <a href={courseHubLink} target="_blank" rel="noreferrer" className="card group flex h-full items-center justify-between gap-3 p-4" style={{ background: 'linear-gradient(104deg, #e3e4fd, #eaf4fe)' }}>
                      <span>
                        <span className="block font-display text-[15px] font-semibold text-accent">Browse all {liveCourseTotal} courses</span>
                        <span className="mt-0.5 block text-[13px] text-ink/80">The course shelf - free and open</span>
                      </span>
                      <ArrowUpRight size={18} className="shrink-0 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </StaggerItem>
                </Stagger>
              </>
            )}
          </div>
        </div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <div>
            <div className="flex flex-wrap items-center gap-2">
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
          </div>
        )}
      </Modal>
    </section>
  )
}

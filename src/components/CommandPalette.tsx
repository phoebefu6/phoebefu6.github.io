import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, Hash, Layers, GraduationCap, Compass, BookOpen, CornerDownLeft } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { LinkedinIcon } from './ui/BrandIcons'
import { projects, shelves, courseHubLink } from '../data/projects'
import { services } from '../data/services'
import { profile } from '../data/profile'
import { track } from '../lib/track'

type Item = {
  id: string
  title: string
  hint: string
  group: 'Jump to' | 'Products' | 'Courses' | 'Shelves' | 'Services' | 'Connect'
  icon: LucideIcon | typeof LinkedinIcon
  run: () => void
  extra?: string
}

const COURSES_URL = 'https://raw.githubusercontent.com/phoebefu6/learn-with-phoebe/main/courses.json'

const go = (hash: string) => { document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }); history.replaceState(null, '', hash) }
const open = (url: string) => window.open(url, '_blank', 'noopener')

const staticItems: Item[] = [
  ...[['#about', 'About'], ['#products', 'Library'], ['#services', 'Services'], ['#writes', 'Writes'], ['#contact', 'Contact']].map(
    ([h, t]) => ({ id: `nav${h}`, title: t, hint: 'Section', group: 'Jump to' as const, icon: Hash, run: () => go(h) }),
  ),
  { id: 'connect', title: 'Connect on LinkedIn', hint: 'Follow or connect first', group: 'Connect', icon: LinkedinIcon, run: () => open(profile.socials.linkedin) },
  ...projects.map((p) => ({
    id: `p-${p.id}`, title: p.name, hint: p.tagline, group: 'Products' as const, icon: Layers, extra: p.description + ' ' + p.tech.join(' '),
    run: () => { go('#products'); window.dispatchEvent(new CustomEvent('open-product', { detail: p.id })) },
  })),
  ...services.filter((s) => s.featured).map((s) => ({
    id: `s-${s.id}`, title: s.name, hint: 'Service', group: 'Services' as const, icon: Compass, extra: s.overview, run: () => go('#services'),
  })),
  ...shelves.map((s) => ({
    id: `sh-${s.id}`, title: s.name, hint: `${s.liveCount} courses`, group: 'Shelves' as const, icon: BookOpen, extra: s.samples, run: () => open(courseHubLink),
  })),
]

/** Live courses from the hub, loaded the first time the palette opens. Fails quietly to the static items. */
function useCourses(enabled: boolean) {
  const [items, setItems] = useState<Item[]>([])
  const loaded = useRef(false)
  useEffect(() => {
    if (!enabled || loaded.current) return
    loaded.current = true
    fetch(COURSES_URL)
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { courses?: { slug: string; title: string; blurb?: string; bucket?: string; status?: string }[] } | null) => {
        const live = (d?.courses ?? []).filter((c) => !('status' in c) && c.bucket !== 'move')
        setItems(live.map((c) => ({
          id: `c-${c.slug}`, title: c.title, hint: 'Free course', group: 'Courses' as const, icon: GraduationCap,
          extra: c.blurb ?? '', run: () => open(`https://phoebefu6.github.io/${c.slug}/`),
        })))
      })
      .catch(() => { loaded.current = false })
  }, [enabled])
  return items
}

function rank(items: Item[], q: string): Item[] {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean)
  if (terms.length === 0) return items.filter((i) => i.group !== 'Courses' && i.group !== 'Shelves').slice(0, 12)
  const scored: [number, Item][] = []
  for (const it of items) {
    const title = it.title.toLowerCase()
    const hay = `${title} ${it.hint} ${it.extra ?? ''} ${it.group}`.toLowerCase()
    if (!terms.every((t) => hay.includes(t))) continue
    const score = (title.startsWith(terms[0]) ? 0 : title.includes(terms[0]) ? 1 : 2) * 10 + (it.group === 'Jump to' ? 0 : 1)
    scored.push([score, it])
  }
  return scored.sort((a, b) => a[0] - b[0]).slice(0, 10).map(([, i]) => i)
}

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const courses = useCourses(open)
  const results = useMemo(() => rank([...staticItems, ...courses], q), [q, courses])
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen((o) => !o) }
      else if (e.key === 'Escape') setOpen(false)
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('open-palette', onOpen)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('open-palette', onOpen) }
  }, [])

  useEffect(() => { if (open) { setQ(''); setSel(0); track('palette-open') } }, [open])
  useEffect(() => { setSel(0) }, [q])
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-i="${sel}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [sel])

  const choose = (it?: Item) => { if (!it) return; setOpen(false); track(`palette-${it.id}`); it.run() }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh]"
          style={{ background: 'rgba(245, 245, 250, 0.8)', backdropFilter: 'blur(6px)' }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog" aria-modal="true" aria-label="Search the site"
            className="w-full max-w-[620px] overflow-hidden border border-line bg-paper shadow-[0_30px_80px_-30px_rgba(67,58,142,0.5)]"
            style={{ borderRadius: 18 }}
            initial={{ opacity: 0, y: -12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-line px-5 py-4">
              <Search size={18} className="text-accent" />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)) }
                  if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)) }
                  if (e.key === 'Enter') { e.preventDefault(); choose(results[sel]) }
                }}
                placeholder={`Search ${courses.length ? courses.length + ' courses, ' : ''}products and sections`}
                aria-label="Search"
                role="combobox"
                aria-expanded="true"
                aria-controls="cmd-list"
                aria-activedescendant={results[sel] ? `cmd-${results[sel].id}` : undefined}
                className="flex-1 bg-transparent text-[16px] text-ink outline-none placeholder:text-muted"
              />
              <span className="kbd">Esc</span>
            </div>
            <ul id="cmd-list" ref={listRef} role="listbox" className="thin-scroll max-h-[52vh] overflow-y-auto p-2">
              {results.length === 0 && (
                <li className="px-4 py-8 text-center text-sm text-muted">No match. Try a tool or topic, like "rag" or "governance".</li>
              )}
              {results.map((it, i) => (
                <li
                  key={it.id}
                  id={`cmd-${it.id}`}
                  data-i={i}
                  role="option"
                  aria-selected={i === sel}
                  onMouseMove={() => setSel(i)}
                  onClick={() => choose(it)}
                  className="cmd-row flex cursor-pointer items-center gap-3 rounded-[12px] px-3 py-2.5"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[9px] bg-tint text-accent"><it.icon size={15} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="cmd-title block truncate text-[14px] font-medium text-ink">{it.title}</span>
                    <span className="block truncate text-[12px] text-muted">{it.hint}</span>
                  </span>
                  <span className="text-[11px] font-medium text-muted">{it.group}</span>
                  {i === sel && <CornerDownLeft size={14} className="text-accent" />}
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-4 border-t border-line px-5 py-2.5 text-[12px] text-muted">
              <span><span className="kbd">↑</span> <span className="kbd">↓</span> move</span>
              <span><span className="kbd">↵</span> open</span>
              <span className="ml-auto"><span className="kbd">⌘</span> <span className="kbd">K</span> anywhere</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

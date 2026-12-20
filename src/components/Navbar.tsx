import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Search } from 'lucide-react'
import { LinkedinIcon } from './ui/BrandIcons'
import { primaryCta } from '../data/profile'

const links = [
  { id: 'about', label: 'About' },
  { id: 'products', label: 'Library' },
  { id: 'services', label: 'Services' },
  { id: 'writes', label: 'Writes' },
  { id: 'contact', label: 'Contact' },
]

/** Brand mark: violet talk bubble, white "pf", one periwinkle dot (brand-phoebe.md). */
function Mark() {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden>
      <path d="M6 4h20a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H14l-6 5v-5H6a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z" fill="#433a8e" />
      <text x="15.5" y="18.5" textAnchor="middle" fontFamily="Poppins, Inter, sans-serif" fontWeight="700" fontSize="11" fill="#fff">pf</text>
      <circle cx="25" cy="9" r="2.2" fill="#9fa1f8" />
    </svg>
  )
}

export function Navbar() {
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    for (const id of ['top', ...links.map((l) => l.id)]) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={`site-header fixed top-0 inset-x-0 z-[80] transition-[border-color] duration-300 border-b ${
        scrolled ? 'border-line' : 'border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-[1240px] items-center gap-6 px-6 py-3 lg:px-10">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Phoebe Fu, back to top">
          <Mark />
          <span className="wordmark text-[18px]">Phoebe Fu</span>
        </a>

        <div className="ml-auto hidden lg:flex items-center gap-1">
          {links.map((l) => {
            const on = active === l.id
            return (
              <a key={l.id} href={`#${l.id}`} className={`nav-pill relative ${on ? 'on' : ''}`} aria-current={on ? 'true' : undefined}>
                {on && (
                  <motion.span
                    layoutId="nav-pill"
                    className="nav-pill-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{l.label}</span>
              </a>
            )
          })}
        </div>

        <button
          onClick={() => window.dispatchEvent(new Event('open-palette'))}
          className="ml-auto lg:ml-0 inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-2 text-[13px] text-muted transition-colors hover:border-peri hover:text-accent"
          aria-label="Search the site (Command K)"
        >
          <Search size={14} />
          <span className="hidden sm:inline">Search</span>
          <span className="kbd hidden sm:inline-grid">⌘K</span>
        </button>

        <a
          href={primaryCta.href}
          {...(primaryCta.external ? { target: '_blank', rel: 'noreferrer' } : {})}
          className="hidden lg:inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-[13px] font-semibold text-accent transition-colors hover:border-peri"
        >
          <LinkedinIcon size={14} /> Connect
        </a>

        <button
          className="lg:hidden rounded-full border border-line p-2 text-ink"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden border-b border-line"
          >
            <div className="flex flex-col px-6 py-3 gap-1">
              {links.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="rounded-[10px] px-3 py-2.5 text-[15px] font-medium text-ink hover:bg-tint-deep hover:text-accent transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

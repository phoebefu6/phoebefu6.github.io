import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { LinkedinIcon } from './ui/BrandIcons'
import { Magnet } from './ui/Magnet'
import { profile, primaryCta } from '../data/profile'
import { track } from '../lib/track'

const ease = [0.21, 0.68, 0.36, 0.98] as const
const spring = [0.16, 1.3, 0.3, 1] as const

function SpringLine({ children, delay }: { children: React.ReactNode; delay: number }) {
  const reduce = useReducedMotion()
  return (
    <span className="block">
      <motion.span
        className="inline-block will-change-transform"
        initial={reduce ? false : { opacity: 0, y: 50, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.9, delay, ease: spring }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/**
 * The mechanism, hand drawn: a demo sits on one cliff, production on the other.
 * The gap is what "end to end" means - three planks (trusted data, guardrails,
 * people who use it) carry the work across; without them pilots fall into the gap.
 * Ink + violet, one periwinkle plank, one petal-pink touch (brand rule 4).
 */
function BridgeSketch() {
  const ink = '#1f1e3d'
  const violet = '#433a8e'
  return (
    <svg viewBox="0 0 520 452" className="h-auto w-full" role="img"
      aria-label="Sketch: a demo on the left cliff, production on the right cliff, bridged by three planks - trusted data, guardrails, people who use it. Pilots without the bridge fall into the gap.">
      {/* cliffs */}
      <path className="draw" style={{ ['--len' as string]: 700 }} d="M12 262 C70 256 140 258 198 262 L206 418 L12 418"
        fill="#f5f5fa" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
      <path className="draw" style={{ ['--len' as string]: 700 }} d="M508 236 C440 230 380 232 330 238 L318 418 L508 418"
        fill="#f5f5fa" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
      {/* hatching on the cliffs */}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={`l${i}`} d={`M${30 + i * 32} ${300 + (i % 2) * 30} l18 -10`} stroke="#c9c8d9" strokeWidth="1.6" strokeLinecap="round" />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <path key={`r${i}`} d={`M${350 + i * 38} ${290 + (i % 2) * 34} l18 -10`} stroke="#c9c8d9" strokeWidth="1.6" strokeLinecap="round" />
      ))}

      {/* the gap and what falls into it */}
      <ellipse cx="262" cy="404" rx="46" ry="10" fill="#f5d3e6" />
      <path d="M228 300 C236 330 246 352 256 382" fill="none" stroke={violet} strokeWidth="1.6" strokeDasharray="4 5" strokeLinecap="round" />
      <path d="M250 372 l6 12 l5 -12" fill="none" stroke={violet} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <text x="262" y="444" textAnchor="middle" className="hand" fontSize="19" fill={ink}>where most pilots stop</text>

      {/* three planks */}
      {[
        { x: 202, y: 252, label: 'trusted data', fill: '#e3e4fd', ly: 222, lx: 236, anchor: 'end' as const },
        { x: 246, y: 248, label: 'guardrails', fill: '#9fa1f8', ly: 190, lx: 266, anchor: 'middle' as const },
        { x: 290, y: 243, label: 'people use it', fill: '#e3e4fd', ly: 156, lx: 318, anchor: 'middle' as const },
      ].map((p) => (
        <g key={p.label}>
          <rect x={p.x} y={p.y} width="40" height="16" rx="3" fill={p.fill} stroke={ink} strokeWidth="2"
            transform={`rotate(-3 ${p.x + 20} ${p.y + 8})`} />
          <path d={`M${p.x + 20} ${p.ly + 6} L${p.x + 20} ${p.y - 6}`} stroke={ink} strokeWidth="1.3" strokeDasharray="2 4" />
          <text x={p.lx} y={p.ly} textAnchor={p.anchor} className="hand" fontSize="20" fontWeight="600" fill={violet}>{p.label}</text>
        </g>
      ))}

      {/* left: the demo */}
      <g>
        <rect x="58" y="206" width="78" height="48" rx="5" fill="#fff" stroke={ink} strokeWidth="2.2" />
        <rect x="66" y="214" width="62" height="32" rx="2" fill="#e3e4fd" />
        <path d="M74 236 l10 -8 l9 5 l14 -11" fill="none" stroke={violet} strokeWidth="2" strokeLinecap="round" />
        <path d="M48 258 L146 258" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
        <text x="97" y="188" textAnchor="middle" className="hand" fontSize="21" fill={ink}>the demo</text>
        <text x="97" y="168" textAnchor="middle" className="hand" fontSize="17" fill="#6b6a85">anyone ships this now</text>
      </g>

      {/* right: production, with the metric that moved */}
      <g>
        <path d="M456 234 L456 120" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M456 122 C476 114 492 130 512 122 L512 152 C492 160 476 144 456 152 Z" fill={violet} />
        <rect x="372" y="200" width="12" height="32" rx="2" fill="#a6d3fa" stroke={ink} strokeWidth="1.6" />
        <rect x="390" y="186" width="12" height="46" rx="2" fill="#a6d3fa" stroke={ink} strokeWidth="1.6" />
        <rect x="408" y="166" width="12" height="66" rx="2" fill={violet} stroke={ink} strokeWidth="1.6" />
        <text x="430" y="94" textAnchor="middle" className="hand" fontSize="21" fill={ink}>in production,</text>
        <text x="430" y="114" textAnchor="middle" className="hand" fontSize="21" fill={ink}>metric moved</text>
      </g>

      {/* the spark line: one hand-drawn arc from pain to solution */}
      <path className="draw" style={{ ['--len' as string]: 520, animationDelay: '0.6s' }}
        d="M110 150 C190 40 330 30 410 70" fill="none" stroke={violet} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M400 60 l12 10 l-14 6" fill="none" stroke={violet} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="262" y="40" textAnchor="middle" className="hand" fontSize="23" fontWeight="600" fill={violet}>end to end = the bridge</text>
    </svg>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-paper"
      style={{ background: 'radial-gradient(900px 420px at 85% 10%, #eef0fe, rgba(255,255,255,0) 70%), #fff' }}
    >
      <div className="relative mx-auto grid w-full max-w-[1240px] items-center gap-12 px-6 pt-32 pb-20 lg:grid-cols-[1.3fr_1fr] lg:px-10 lg:pt-40 lg:pb-28">
        <div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="mb-7 flex flex-wrap gap-2"
          >
            <span className="chip solid">Fractional CDAIO</span>
            <span className="chip" style={{ ['--h' as string]: 212 }}>Data &amp; AI leadership</span>
            <span className="chip" style={{ ['--h' as string]: 322 }}>Singapore</span>
          </motion.p>

          <h1 className="hero-headline text-ink">
            <SpringLine delay={0.05}>Anyone can ship now.</SpringLine>
            <SpringLine delay={0.2}>
              Taking it <span className="whitespace-nowrap">end to end</span>
            </SpringLine>
            <SpringLine delay={0.35}>
              <span className="relative inline-block isolate text-accent">
                is still the job.
                <motion.span
                  aria-hidden
                  className="absolute -z-10 bg-peach"
                  style={{ left: '-0.05em', right: '-0.05em', bottom: '0.06em', height: '0.24em', originX: 0 }}
                  initial={reduce ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 1, ease: [0.77, 0, 0.18, 1] }}
                />
              </span>
            </SpringLine>
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease }}
            className="mt-7 max-w-[60ch] text-[17px] md:text-lg text-muted leading-relaxed"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnet>
              <a
                href={primaryCta.href}
                {...(primaryCta.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                onClick={() => track('cta-hero-linkedin')}
                className="btn btn-primary group"
              >
                <LinkedinIcon size={15} />
                Connect on LinkedIn
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
              </a>
            </Magnet>
            <a href="#services" onClick={() => track('cta-hero-services')} className="btn btn-ghost">
              See how I help
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="relative mx-auto w-full max-w-[540px]"
        >
          <BridgeSketch />
        </motion.div>
      </div>
    </section>
  )
}

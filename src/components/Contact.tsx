import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './ui/Reveal'
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons'
import { Duo } from './ui/Duo'
import { profile, primaryCta } from '../data/profile'
import { track } from '../lib/track'

const channels = [
  {
    label: 'LinkedIn',
    href: profile.socials.linkedin,
    icon: LinkedinIcon,
    value: 'phoebe-fu',
    note: 'Three series a week, and where every conversation starts.',
  },
  {
    label: 'GitHub',
    href: profile.socials.github,
    icon: GithubIcon,
    value: 'phoebefu6',
    note: 'The daily build log - every product on this page lives here.',
  },
]

/** One soft cool band (the reference's notice wash) holding the single call to action. */
export function Contact() {
  return (
    <section id="contact" className="relative px-6 py-24 md:py-32 lg:px-10">
      <Reveal>
        <div className="notice mx-auto grid max-w-[1240px] gap-10 p-8 md:p-14 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <div className="flex items-start gap-4">
              <Duo name="ChatsCircle" size={52} />
              <div className="min-w-0">
                <h2 className="section-headline text-ink">Let's build something that ships</h2>
                <span className="spark-bar" aria-hidden />
              </div>
            </div>
            <p className="mt-5 max-w-[52ch] text-base md:text-lg leading-relaxed text-ink/80">
              A fractional engagement, a workshop, or an idea worth debating - it starts with a conversation.
              {profile.email ? '' : ' Follow or connect first, then send a short note about what you need.'}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={primaryCta.href}
                {...(primaryCta.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                onClick={() => track('cta-contact-linkedin')}
                className="btn btn-primary group"
              >
                <LinkedinIcon size={16} />
                Connect on LinkedIn
                <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              {profile.email && (
                <a className="btn btn-ghost" href={`mailto:${profile.email}`}>{profile.email}</a>
              )}
            </div>
            <p className="mt-6 text-sm text-ink/75">
              Based in {profile.location}. Working regionally and remotely across ecommerce, healthcare, financial services, and consulting.
            </p>
          </div>

          <div className="grid gap-3">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                onClick={() => track(`contact-${c.label.toLowerCase()}`)}
                className="card group flex items-center gap-4 p-5"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[12px] bg-tint-deep text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <c.icon size={22} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline gap-2">
                    <span className="font-display text-base font-semibold text-ink">{c.label}</span>
                    <span className="text-[13px] font-medium text-accent">{c.value}</span>
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-muted">{c.note}</span>
                </span>
                <ArrowUpRight size={16} className="shrink-0 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}

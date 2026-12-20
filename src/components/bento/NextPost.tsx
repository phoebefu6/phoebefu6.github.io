import { ArrowUpRight } from 'lucide-react'
import { LinkedinIcon } from '../ui/BrandIcons'
import { profile } from '../../data/profile'
import { nextPost } from '../../lib/week'

/** Which series lands next on LinkedIn - computed from the day, so it is never stale. */
export function NextPost() {
  const { series, when } = nextPost()
  return (
    <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="tile spot group flex h-full flex-col p-5">
      <div className="flex items-center justify-between">
        <span className="tile-label">Next on LinkedIn</span>
        <LinkedinIcon size={16} />
      </div>
      <span className="chip solid mt-3 self-start">{when}</span>
      <p className="mt-2 font-display text-lg font-semibold leading-snug text-ink group-hover:text-accent transition-colors">{series.name}</p>
      <p className="mt-1 text-[13px] leading-snug text-muted">{series.format}</p>
      <span className="mt-auto inline-flex items-center gap-1 pt-3 text-[13px] font-semibold text-accent">
        Follow the series <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </a>
  )
}

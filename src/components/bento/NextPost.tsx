import { LinkedinIcon } from '../ui/BrandIcons'
import { profile } from '../../data/profile'
import { writeSeries } from '../../data/writes'

/** The weekly LinkedIn schedule - fixed days only, no "next"/"today" claims (Phoebe, 2026-12-20). */
export function NextPost() {
  return (
    <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="tile spot group flex h-full flex-col p-5">
      <div className="flex items-center justify-between">
        <span className="tile-label">Every week on LinkedIn</span>
        <LinkedinIcon size={16} aria-label="Follow on LinkedIn" />
      </div>
      <ul className="mt-3 space-y-2.5">
        {writeSeries.map((s) => (
          <li key={s.id} className="flex items-baseline gap-2">
            <span className="w-9 shrink-0 font-display text-[13px] font-semibold text-accent">{s.day.slice(0, 3)}</span>
            <span className="min-w-0">
              <span className="block text-[14px] font-medium leading-snug text-ink group-hover:text-accent transition-colors">{s.name}</span>
              <span className="block text-[12px] leading-snug text-muted">{s.format}</span>
            </span>
          </li>
        ))}
      </ul>
    </a>
  )
}

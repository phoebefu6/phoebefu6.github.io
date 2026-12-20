import { useEffect, useState } from 'react'
import { GithubIcon } from '../ui/BrandIcons'
import { profile } from '../../data/profile'

type Activity = { total: number; activeDays: number; streak: number; days: { date: string; n: number }[] }

/**
 * Phoebe's GitHub contribution calendar - the same grid as her profile - written to
 * /activity.json at build time by scripts/fetch-activity.mjs (refreshed by the daily
 * deploy). If the file is missing the tile is a plain link, never an empty grid.
 */
function useActivity() {
  const [data, setData] = useState<Activity | null>(null)
  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}activity.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d: Activity | null) => { if (d?.days?.length) setData(d) })
      .catch(() => {})
  }, [])
  return data
}

const level = (n: number) => (n === 0 ? 0 : n <= 5 ? 1 : n <= 20 ? 2 : 3)
const fmt = (n: number) => n.toLocaleString('en-US')

export function Activity() {
  const a = useActivity()

  return (
    <a href={profile.socials.github} target="_blank" rel="noreferrer" className="tile spot group flex h-full flex-col p-5">
      <div className="flex items-center justify-between">
        <span className="tile-label">Building in public</span>
        <GithubIcon size={16} />
      </div>
      {a ? (
        <>
          <p className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="tile-num text-3xl tabular-nums">{fmt(a.total)}</span>
            <span className="text-[13px] text-muted">contributions in the last year</span>
          </p>
          {a.streak >= 2 && (
            <span className="chip solid mt-2 self-start tabular-nums">{a.streak}-day streak</span>
          )}
          <div
            className="mt-3 grid grid-flow-col gap-[2px]"
            style={{ gridTemplateRows: 'repeat(7, auto)', gridTemplateColumns: `repeat(${Math.ceil(a.days.length / 7)}, minmax(0, 1fr))` }}
            role="img"
            aria-label={`${fmt(a.total)} GitHub contributions in the last year, current streak ${a.streak} days`}
          >
            {a.days.map((d) => (
              <span key={d.date} className="heat" data-l={level(d.n)} title={`${d.date}: ${d.n}`} />
            ))}
          </div>
          <p className="mt-2 text-[11px] text-muted">Last 26 weeks</p>
        </>
      ) : (
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Every product and course here is built in the open. See the daily commits on GitHub.
        </p>
      )}
      <span className="mt-auto pt-3 text-[13px] font-semibold text-accent group-hover:text-accent-deep">github.com/phoebefu6</span>
    </a>
  )
}

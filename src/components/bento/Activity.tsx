import { useEffect, useState } from 'react'
import { GithubIcon } from '../ui/BrandIcons'
import { profile } from '../../data/profile'

const WEEKS = 12
const USER = 'phoebefu6'

type Day = { date: string; n: number }

/**
 * Build activity from GitHub's public events API, fetched in the visitor's browser
 * (no token, 60 requests per hour per visitor - plenty). Counts commits Phoebe pushed
 * per day for the period the feed covers (at most 12 weeks). If the fetch fails the tile still reads: it just
 * shows the link, never an empty or broken grid.
 */
function useActivity() {
  const [days, setDays] = useState<Day[] | null>(null)
  useEffect(() => {
    const ctrl = new AbortController()
    const pages = [1, 2, 3].map((p) =>
      fetch(`https://api.github.com/users/${USER}/events/public?per_page=100&page=${p}`, { signal: ctrl.signal })
        .then((r) => (r.ok ? r.json() : []))
        .catch(() => []),
    )
    Promise.all(pages).then((all) => {
      const events = all.flat() as { type: string; created_at: string; payload?: { size?: number } }[]
      if (events.length === 0) return
      const counts = new Map<string, number>()
      for (const e of events) {
        if (e.type !== 'PushEvent') continue
        const d = e.created_at.slice(0, 10)
        counts.set(d, (counts.get(d) ?? 0) + Math.max(1, e.payload?.size ?? 1))
      }
      // The feed holds only the latest ~300 events, so draw just the days it covers -
      // older days are unknown, not idle, and must not render as empty squares.
      const oldest = events.reduce((m, e) => (e.created_at < m ? e.created_at : m), events[0].created_at)
      const end = new Date()
      const covered = Math.ceil((end.getTime() - new Date(oldest).getTime()) / 86400000)
      const span = Math.min(WEEKS * 7, Math.max(7, Math.ceil(covered / 7) * 7))
      const out: Day[] = []
      for (let i = span - 1; i >= 0; i--) {
        const d = new Date(end)
        d.setUTCDate(end.getUTCDate() - i)
        const key = d.toISOString().slice(0, 10)
        out.push({ date: key, n: counts.get(key) ?? 0 })
      }
      setDays(out)
    })
    return () => ctrl.abort()
  }, [])
  return days
}

const level = (n: number) => (n === 0 ? 0 : n < 3 ? 1 : n < 8 ? 2 : 3)

export function Activity() {
  const days = useActivity()
  const total = days?.reduce((a, d) => a + d.n, 0) ?? 0
  const active = days?.filter((d) => d.n > 0).length ?? 0

  return (
    <a href={profile.socials.github} target="_blank" rel="noreferrer" className="tile spot group flex h-full flex-col p-5">
      <div className="flex items-center justify-between">
        <span className="tile-label">Building in public</span>
        <GithubIcon size={16} />
      </div>
      {days && total > 0 ? (
        <>
          <p className="mt-3 flex items-baseline gap-2">
            <span className="tile-num text-3xl tabular-nums">{total}</span>
            <span className="text-[13px] text-muted">commits on {active} of the last {days.length} days</span>
          </p>
          <div className="mt-4 grid grid-flow-col gap-[3px]" style={{ gridTemplateRows: 'repeat(7, 12px)', gridAutoColumns: '12px' }} role="img"
            aria-label={`${total} commits pushed on ${active} of the last ${days.length} days`}>
            {days.map((d) => (
              <span key={d.date} className="heat" data-l={level(d.n)} title={`${d.date}: ${d.n}`} />
            ))}
          </div>
        </>
      ) : (
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Every product and course here is built in the open. See the daily commits on GitHub.
        </p>
      )}
      <span className="mt-auto pt-3 text-[13px] font-semibold text-accent group-hover:text-accent-deep">github.com/{USER}</span>
    </a>
  )
}

/**
 * Writes public/activity.json from Phoebe's GitHub contribution calendar - the same
 * grid as her profile, so it counts every day she commits (public events only saw
 * ~300 recent pushes and showed a daily committer as idle).
 *
 * Runs before every build (the workflow deploys daily). Uses GITHUB_TOKEN for the
 * GraphQL API. On any failure it exits non-zero WITHOUT writing, and the tile
 * falls back to a plain link - it never shows an empty or invented grid.
 * The file is a build artifact: gitignored, never committed.
 */
import { writeFile, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const USER = 'phoebefu6'
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'activity.json')
const token = process.env.GITHUB_TOKEN
if (!token) { console.error('fetch-activity: no GITHUB_TOKEN, skipping'); process.exit(1) }

const query = `query { user(login: "${USER}") { contributionsCollection { contributionCalendar {
  totalContributions weeks { contributionDays { date contributionCount } } } } } }`

const res = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'site-build' },
  body: JSON.stringify({ query }),
  signal: AbortSignal.timeout(20000),
}).catch((e) => { console.error(`fetch-activity: ${e.message}`); process.exit(1) })
if (!res.ok) { console.error(`fetch-activity: HTTP ${res.status}`); process.exit(1) }
const body = await res.json()
const cal = body?.data?.user?.contributionsCollection?.contributionCalendar
if (!cal?.weeks?.length) { console.error('fetch-activity: no calendar in response'); process.exit(1) }

const days = cal.weeks.flatMap((w) => w.contributionDays).map((d) => ({ date: d.date, n: d.contributionCount }))

// Current streak: consecutive days with contributions, ending today or yesterday
// (today may simply not have its commits yet).
let i = days.length - 1
if (days[i]?.n === 0) i--
let streak = 0
while (i >= 0 && days[i].n > 0) { streak++; i-- }

const out = {
  user: USER,
  generatedAt: new Date().toISOString(),
  total: cal.totalContributions,
  activeDays: days.filter((d) => d.n > 0).length,
  streak,
  // Whole calendar weeks (Sunday first), so each row in the tile is one weekday. 52 weeks; the tile shows 26 on narrow screens
  days: cal.weeks.slice(-52).flatMap((w) => w.contributionDays).map((d) => ({ date: d.date, n: d.contributionCount })),
}
await mkdir(dirname(OUT), { recursive: true })
await writeFile(OUT, JSON.stringify(out))
console.log(`fetch-activity: ${out.total} contributions, ${out.streak}-day streak, ${out.days.length} days written`)

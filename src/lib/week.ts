import { writeSeries, type WriteSeries } from '../data/writes'

const dayIndex: Record<string, number> = { Monday: 1, Wednesday: 3, Friday: 5 }

/** The next posting day in Singapore time: today if it is a posting day, else the next one. */
export function nextPost(now = new Date()): { series: WriteSeries; when: string } {
  const sgt = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Singapore' }))
  const today = sgt.getDay()
  let best = writeSeries[0]
  let bestGap = 8
  for (const s of writeSeries) {
    const gap = (dayIndex[s.day] - today + 7) % 7
    if (gap < bestGap) { best = s; bestGap = gap }
  }
  const when = bestGap === 0 ? 'Today' : bestGap === 1 ? 'Tomorrow' : best.day
  return { series: best, when }
}

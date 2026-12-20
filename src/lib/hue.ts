import type { CSSProperties } from 'react'

/**
 * A stable hue per label, so a topic keeps its colour on every chip and tile
 * (borrowed from public-speaking-partner). Held to the brand's cool family:
 * sky blue (210) through periwinkle to violet (275) - no magenta, no warm hue.
 */
export function hueOf(label: string): number {
  let h = 0
  const s = label.toLowerCase()
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 997
  return 210 + (h % 66)
}

export const hued = (label: string): CSSProperties => ({ ['--h' as string]: hueOf(label) })

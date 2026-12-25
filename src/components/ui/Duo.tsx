import {
  Binoculars, BookOpen, Briefcase, ChartLine, ChartPieSlice, ChatsCircle, Compass, Cpu, Crown, Cube, Database,
  GraduationCap, Handshake, Lightbulb, Package, Palette, PenNib, PresentationChart, RocketLaunch,
  ShieldCheck, SquaresFour, Stack, Star, Target, TrendUp, UserFocus, UsersThree, Wrench,
} from '@phosphor-icons/react'
import type { Icon } from '@phosphor-icons/react'

/**
 * The ONE place the site's picture icons live (added 2026-12-25). Every section asks for an
 * icon by name, so data files keep plain strings and no component carries its own icon map.
 * Small UI glyphs (arrows, close, search) stay on lucide-react.
 *
 * Names on the left are what the data files already use; a few are old Lucide names kept
 * as aliases so the data did not have to change.
 */
const registry: Record<string, Icon> = {
  Binoculars, BookOpen, Briefcase, ChartLine, ChartPieSlice, ChatsCircle, Compass, Cpu, Crown, Cube, Database,
  GraduationCap, Handshake, Lightbulb, Package, Palette, PenNib, PresentationChart, RocketLaunch,
  ShieldCheck, SquaresFour, Stack, Star, Target, TrendUp, UserFocus, UsersThree, Wrench,
  // aliases for names already in src/data
  Layers: Stack,
  PackageCheck: Package,
  LineChart: ChartLine,
  TrendingUp: TrendUp,
  Presentation: PresentationChart,
  Box: Cube,
  Blocks: SquaresFour,
}

export type DuoTone = 'peri' | 'sky' | 'pink'
export const duoTones: DuoTone[] = ['peri', 'sky', 'pink']

interface DuoProps {
  name: string
  /** Which brand accent fills the second layer. Violet always draws the line. */
  tone?: DuoTone
  /** Tile edge in px. The glyph is 58% of it. */
  size?: number
  /** Bare glyph, no tile - for chips and rail stops. */
  bare?: boolean
  className?: string
}

/** A two-tone brand icon: violet line, one accent fill, on a mist tile. */
export function Duo({ name, tone = 'peri', size = 48, bare = false, className = '' }: DuoProps) {
  const Glyph = registry[name] ?? Stack
  if (bare) {
    return <Glyph weight="duotone" size={size} className={`duo-glyph duo-${tone} ${className}`} aria-hidden />
  }
  return (
    <span
      className={`duo duo-${tone} ${className}`}
      style={{ width: size, height: size, borderRadius: Math.round(size * 0.29) }}
      aria-hidden
    >
      <Glyph weight="duotone" size={Math.round(size * 0.58)} />
    </span>
  )
}

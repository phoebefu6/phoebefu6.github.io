/**
 * Status pills. Meaning comes from fill depth + glyph, never colour alone:
 * solid violet = shipped, tint = in progress, outline = early.
 */
const statusStyles: Record<string, { cls: string; glyph: string }> = {
  Live: { cls: 'chip solid', glyph: '●' },
  Beta: { cls: 'chip', glyph: '◐' },
  Research: { cls: 'chip plain', glyph: '○' },
  Internal: { cls: 'chip plain', glyph: '-' },
  'Open Source': { cls: 'chip', glyph: '★' },
  Concept: { cls: 'chip plain', glyph: '-' },
  Exploring: { cls: 'chip plain', glyph: '○' },
  Prototyping: { cls: 'chip', glyph: '◐' },
  Validated: { cls: 'chip solid', glyph: '●' },
}

export function StatusBadge({ status }: { status: string }) {
  const s = statusStyles[status] ?? statusStyles.Internal
  return (
    <span className={s.cls}>
      <span aria-hidden className="text-[9px] leading-none">{s.glyph}</span>
      {status}
    </span>
  )
}

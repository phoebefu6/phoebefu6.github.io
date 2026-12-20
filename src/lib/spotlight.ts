/**
 * One document-level pointer listener feeds the cursor position to whichever
 * `.spot` element is under it (as --mx / --my). The glow itself is pure CSS,
 * so it costs nothing where there is no hover (touch) and needs no wiring per card.
 */
export function installSpotlight(): () => void {
  if (typeof window === 'undefined' || !window.matchMedia('(hover: hover)').matches) return () => {}
  const onMove = (e: PointerEvent) => {
    const el = (e.target as Element | null)?.closest?.('.spot') as HTMLElement | null
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  window.addEventListener('pointermove', onMove, { passive: true })
  return () => window.removeEventListener('pointermove', onMove)
}

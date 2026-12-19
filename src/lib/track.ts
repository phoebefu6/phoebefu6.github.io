/**
 * Click tracking hook. No analytics script is installed yet (decided 2026-12-19).
 * When one is added (GoatCounter, Umami or Plausible), wire it in here only -
 * every call to action already calls track().
 */
declare global {
  interface Window {
    goatcounter?: { count: (o: { path: string; title?: string; event: boolean }) => void }
    umami?: { track: (event: string) => void }
    plausible?: (event: string) => void
  }
}

export function track(event: string) {
  window.goatcounter?.count({ path: event, title: event, event: true })
  window.umami?.track(event)
  window.plausible?.(event)
}

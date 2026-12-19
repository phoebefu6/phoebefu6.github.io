export interface CaseStudy {
  id: string
  /** Anonymised - never an employer name, e.g. "A large Asian bank". */
  client: string
  problem: string
  decision: string
  /** The number that moved, with its unit and timeframe, e.g. "+18% repeat purchase in 6 months". */
  result: string
}

/**
 * Case cards (decided 2026-12-19). The section stays hidden while this list is empty.
 * Fill 2-3 real, anonymised cases here. Preview the empty layout with ?cases=preview.
 */
export const cases: CaseStudy[] = []

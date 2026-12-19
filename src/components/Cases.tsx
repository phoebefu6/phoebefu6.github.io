import { SectionTitle } from './ui/SectionTitle'
import { Stagger, StaggerItem } from './ui/Reveal'
import { cases, type CaseStudy } from '../data/cases'

const placeholder: CaseStudy[] = [1, 2, 3].map((n) => ({
  id: `placeholder-${n}`,
  client: 'Client (anonymised)',
  problem: 'The problem they brought, in one sentence.',
  decision: 'The call we made, and why.',
  result: 'Metric moved',
}))

export function Cases() {
  const preview = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('cases') === 'preview'
  const items = cases.length > 0 ? cases : preview ? placeholder : []
  if (items.length === 0) return null

  return (
    <section id="cases" className="relative bg-tint py-28 md:py-40">
      <div className="mx-auto max-w-[1700px] px-6 lg:px-12">
        <SectionTitle
          kicker="Results"
          title="What changed after the work"
          subtitle="Problem, decision, number. Clients anonymised."
        />
        <Stagger className="grid gap-6 md:grid-cols-3">
          {items.map((c) => (
            <StaggerItem key={c.id}>
              <article className="card flex h-full flex-col p-7">
                <p className="text-[12px] font-semibold uppercase tracking-wider text-accent">{c.client}</p>
                <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                  <div>
                    <dt className="font-semibold text-ink">Problem</dt>
                    <dd className="text-muted">{c.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink">Decision</dt>
                    <dd className="text-muted">{c.decision}</dd>
                  </div>
                </dl>
                <p className="mt-auto border-t border-line pt-5 font-display text-2xl font-semibold text-ink">{c.result}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

const steps = [
  {
    step: '01',
    title: 'Farm & cooperative outreach',
    text: 'We identify growers and associations that meet baseline quality and volume criteria, with emphasis on sustainable practices and social compliance.',
  },
  {
    step: '02',
    title: 'Aggregation & preparation',
    text: 'Goods are collected, dried, cleaned, or chilled as required. Lots are labelled for traceability from field to export documentation.',
  },
  {
    step: '03',
    title: 'Export coordination',
    text: 'We align with freight forwarders, inspectors, and your receiving team so paperwork, timing, and product condition stay aligned.',
  },
]

export function Partnerships() {
  return (
    <section
      id="partnerships"
      className="scroll-mt-24 bg-white py-20 sm:py-24"
      aria-labelledby="partnerships-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-start">
          <div>
            <h2 id="partnerships-heading" className="font-display text-3xl font-semibold text-forest-900 sm:text-4xl">
              Farm partnerships that scale
            </h2>
            <p className="mt-4 text-lg text-ink-muted leading-relaxed">
              Quality and quantity both start at the farm. Golden Savanna maintains relationships
              across Ghana’s agricultural belts so we can pool supply without compromising standards.
              Farmers benefit from fair pricing and clearer demand signals; you benefit from a single
              accountable export partner.
            </p>
            <p className="mt-4 text-ink-muted leading-relaxed">
              We welcome dialogue with producer groups interested in export channels, as well as with
              buyers seeking audited or certified supply over time.
            </p>
          </div>
          <ol className="space-y-6">
            {steps.map((s) => (
              <li
                key={s.step}
                className="flex gap-5 rounded-2xl border border-cream-200 bg-cream-50/50 p-6"
              >
                <span className="font-display text-2xl font-semibold text-gold-600 tabular-nums">
                  {s.step}
                </span>
                <div>
                  <h3 className="font-semibold text-forest-900">{s.title}</h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

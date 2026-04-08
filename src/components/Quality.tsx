const pillars = [
  {
    title: 'Inspection & grading',
    description:
      'Visual and, where appropriate, sample-based checks against agreed specifications. Rejections are documented and communicated early.',
  },
  {
    title: 'Traceability',
    description:
      'Batch references tie shipments back to sourcing regions and supplier records—supporting due diligence and recall readiness.',
  },
  {
    title: 'Regulatory awareness',
    description:
      'We stay aligned with Ghana export procedures and work with you on destination-market requirements, including documentation support.',
  },
  {
    title: 'Volume with consistency',
    description:
      'Our network is structured to combine smaller farm outputs into export-scale lots while preserving grade integrity.',
  },
]

export function Quality() {
  return (
    <section
      id="quality"
      className="scroll-mt-24 bg-forest-900 py-20 text-white sm:py-24"
      aria-labelledby="quality-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 id="quality-heading" className="font-display text-3xl font-semibold sm:text-4xl">
            Quality you can verify
          </h2>
          <p className="mt-4 text-lg text-cream-200 leading-relaxed">
            Export food is a trust business. We combine on-the-ground oversight with clear commercial
            terms so expectations are explicit before goods leave the country.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
            >
              <h3 className="font-display text-lg font-semibold text-gold-400">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream-200/90">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

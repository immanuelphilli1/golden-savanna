export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-cream-50 py-20 sm:py-24" aria-labelledby="about-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 id="about-heading" className="font-display text-3xl font-semibold text-forest-900 sm:text-4xl">
            Who we are
          </h2>
          <p className="mt-4 text-lg text-ink-muted leading-relaxed">
            Golden Savanna Food Export is a Ghana-based export company specialising in authentic
            agricultural products for discerning buyers overseas. We work directly with farmers and
            cooperatives to aggregate, grade, and prepare goods that travel well and arrive as
            promised—whether you need container loads or structured long-term supply.
          </p>
        </div>

        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: 'Origin you can stand behind',
              body: 'Our products reflect Ghana’s growing regions and seasons. We help you communicate provenance to your customers with clarity and confidence.',
            },
            {
              title: 'Built for importers',
              body: 'We understand packing lists, phytosanitary requirements, cold-chain where needed, and the importance of predictable lead times.',
            },
            {
              title: 'Relationships, not one-off deals',
              body: 'We invest in repeat business: fair terms for farms, reliable fulfilment for buyers, and transparent communication at every step.',
            },
          ].map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-cream-200 bg-white p-8 shadow-sm transition hover:border-gold-200/80 hover:shadow-md"
            >
              <h3 className="font-display text-xl font-semibold text-forest-900">{item.title}</h3>
              <p className="mt-3 text-ink-muted leading-relaxed">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

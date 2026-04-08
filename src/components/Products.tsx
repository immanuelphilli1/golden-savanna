const categories = [
  {
    title: 'Field crops & grains',
    items: [
      'Maize, rice, and sorghum',
      'Legumes: beans, cowpeas, groundnuts',
      'Roots & tubers prepared for export where regulations allow',
      'Oilseeds and specialty grains on request',
    ],
  },
  {
    title: 'Fresh produce',
    items: [
      'Tropical fruits and vegetables in season',
      'Sorted and graded to your specification',
      'Coordination of harvest windows with shipping schedules',
    ],
  },
  {
    title: 'Livestock & protein',
    items: [
      'Cattle, goats, and poultry sourced through vetted suppliers',
      'Alignment with halal and local regulatory requirements where applicable',
      'Options for live export or approved processing partners',
    ],
  },
]

export function Products() {
  return (
    <section
      id="products"
      className="scroll-mt-24 border-y border-cream-200 bg-cream-100 py-20 sm:py-24"
      aria-labelledby="products-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 id="products-heading" className="font-display text-3xl font-semibold text-forest-900 sm:text-4xl">
            What we export
          </h2>
          <p className="mt-4 text-lg text-ink-muted leading-relaxed">
            Our catalogue is driven by what Ghana grows well and what global markets demand. Tell us
            your product code, grade, and packaging—we will confirm availability, pricing bands, and
            shipment windows.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {categories.map((cat) => (
            <article
              key={cat.title}
              className="flex flex-col rounded-2xl border border-cream-200 bg-white p-8 shadow-sm"
            >
              <h3 className="font-display text-xl font-semibold text-forest-900">{cat.title}</h3>
              <ul className="mt-6 flex flex-1 flex-col gap-3 text-ink-muted">
                {cat.items.map((line) => (
                  <li key={line} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden />
                    <span className="leading-relaxed">{line}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mt-12 rounded-xl border border-gold-200/60 bg-gold-50/80 px-6 py-4 text-center text-sm text-forest-800">
          <strong className="font-semibold">Custom sourcing:</strong> If you need a product not listed
          here, we can often mobilise our network—share your specification and target landed cost.
        </p>
      </div>
    </section>
  )
}

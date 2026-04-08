export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-cream-100 py-20 sm:py-24"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-cream-200 bg-white shadow-lg shadow-forest-900/5 lg:grid lg:grid-cols-2">
          <div className="p-10 sm:p-12 lg:p-14">
            <h2 id="contact-heading" className="font-display text-3xl font-semibold text-forest-900 sm:text-4xl">
              Request a quotation
            </h2>
            <p className="mt-4 text-ink-muted leading-relaxed">
              Share your product, annual or trial volume, destination port, and any certification
              needs. Our team will respond with availability, indicative pricing, and next steps for
              samples or contracts.
            </p>
            <dl className="mt-10 space-y-6 text-sm">
              <div>
                <dt className="font-semibold text-forest-900">Email</dt>
                <dd className="mt-1">
                  <a
                    className="text-gold-700 underline decoration-gold-400/50 underline-offset-2 hover:decoration-gold-600"
                    href="mailto:exports@goldensavanna.com"
                  >
                    exports@goldensavanna.com
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-forest-900">Phone / WhatsApp</dt>
                <dd className="mt-1">
                  <a
                    className="text-gold-700 underline decoration-gold-400/50 underline-offset-2 hover:decoration-gold-600"
                    href="tel:+233000000000"
                  >
                    +233 (0) XX XXX XXXX
                  </a>
                  <span className="mt-2 block text-ink-muted text-xs">
                    Replace with your business number before going live.
                  </span>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-forest-900">Office</dt>
                <dd className="mt-1 text-ink-muted leading-relaxed">
                  Ghana — operational hubs across key agricultural regions. Full address supplied
                  upon engagement.
                </dd>
              </div>
            </dl>
          </div>
          <div className="border-t border-cream-200 bg-forest-800 p-10 text-cream-100 sm:p-12 lg:border-t-0 lg:border-l lg:p-14">
            <h3 className="font-display text-xl font-semibold text-white">What to include</h3>
            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-cream-200">
              <li className="flex gap-3">
                <span className="text-gold-400" aria-hidden>
                  ✓
                </span>
                Product name, grade or variety, and packaging (e.g. 25 kg bags, bulk vessel).
              </li>
              <li className="flex gap-3">
                <span className="text-gold-400" aria-hidden>
                  ✓
                </span>
                Target quantity per shipment and annual forecast.
              </li>
              <li className="flex gap-3">
                <span className="text-gold-400" aria-hidden>
                  ✓
                </span>
                Destination country and preferred incoterms if known.
              </li>
              <li className="flex gap-3">
                <span className="text-gold-400" aria-hidden>
                  ✓
                </span>
                Certifications or audits your supply chain must satisfy.
              </li>
            </ul>
            <a
              href="mailto:exports@goldensavanna.com?subject=Export%20enquiry%20%E2%80%94%20Golden%20Savanna"
              className="mt-10 inline-flex w-full items-center justify-center rounded-full bg-gold-500 px-6 py-3.5 text-sm font-semibold text-forest-900 transition hover:bg-gold-400 sm:w-auto"
            >
              Email us your brief
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

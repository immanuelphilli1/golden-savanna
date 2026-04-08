import heroImage from '../assets/hero.png'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-forest-900" aria-labelledby="hero-heading">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-8 lg:py-24">
        <div className="relative z-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-gold-400">
            Ghana → Global markets
          </p>
          <h1
            id="hero-heading"
            className="mt-3 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]"
          >
            Authentic food from Ghana, export-ready for your business
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-200">
            Golden Savanna Food Export connects international buyers with premium crops and livestock
            sourced through trusted farm partnerships across Ghana. We focus on consistent quality,
            scalable volume, and documentation that meets import standards.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-forest-900 shadow-lg transition hover:bg-gold-400"
            >
              Start a conversation
            </a>
            <a
              href="#products"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
            >
              Explore our range
            </a>
          </div>
        </div>
        <div className="relative lg:justify-self-end">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/40 ring-1 ring-white/10">
            <img
              src={heroImage}
              alt="Fresh produce and agricultural goods representing Ghanaian exports"
              className="aspect-4/3 w-full object-cover"
              width={800}
              height={600}
              loading="eager"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-linear-to-t from-forest-900/60 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}

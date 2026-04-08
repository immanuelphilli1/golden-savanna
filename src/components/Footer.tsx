import logo from '../assets/savanna-logo.png'

const footerLinks = [
  { href: '#about', label: 'About' },
  { href: '#products', label: 'Products' },
  { href: '#partnerships', label: 'Partnerships' },
  { href: '#quality', label: 'Quality' },
  { href: '#contact', label: 'Contact' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-cream-200 bg-cream-50 py-12" role="contentinfo">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
        <div className="max-w-sm">
          <a href="#" className="inline-flex items-center gap-3">
            <img src={logo} alt="" className="h-10 w-auto object-contain" width={140} height={42} />
            <span className="font-display text-lg font-semibold text-forest-900">Golden Savanna</span>
          </a>
          <p className="mt-4 text-sm text-ink-muted leading-relaxed">
            Authentic Ghanaian crops and livestock for international buyers. Farm-linked supply,
            export discipline, and long-term partnerships.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-8 gap-y-2" aria-label="Footer">
          {footerLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium text-ink-muted hover:text-forest-800"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-cream-200 px-4 pt-8 sm:px-6 lg:px-8">
        <p className="text-center text-xs text-ink-muted">
          © {year} Golden Savanna Food Export. All rights reserved. Product availability and
          regulations vary by destination; enquiries are subject to confirmation.
        </p>
      </div>
    </footer>
  )
}

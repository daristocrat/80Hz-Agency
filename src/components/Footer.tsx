import { LogoMark } from './LogoMark'

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Capabilities', href: '#capabilities' },
      { label: 'How it works', href: '#how-it-works' },
      { label: 'Industries', href: '#industries' },
      { label: 'Pricing', href: '#pricing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Book a demo', href: '#contact' },
      { label: 'Referral programme', href: '#contact' },
      { label: 'Case studies', href: '#contact' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <LogoMark />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Voice agents configured for service businesses that need to answer calls,
              manage routine bookings, and keep customer conversations moving.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <p className="text-sm font-semibold text-ink">{col.title}</p>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="text-sm text-muted transition-colors hover:text-lime">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} 80Hz Agency. All rights reserved.</p>
          <p>
            Calls may be recorded for quality and training purposes, with consent
            disclosures included in every agent script.
          </p>
        </div>
      </div>
    </footer>
  )
}

import { useEffect, useState } from 'react'
import { LogoMark } from './LogoMark'

const LINKS = [
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#industries', label: 'Industries' },
  { href: '#pricing', label: 'Pricing' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-base/80 backdrop-blur-md border-b border-border' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#top" aria-label="80Hz Agency home">
          <LogoMark />
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#contact"
            className="text-sm font-medium text-muted transition-colors hover:text-ink"
          >
            Calculate missed-call cost
          </a>
          <a
            href="#contact"
            className="rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-base transition-transform hover:-translate-y-0.5"
          >
            Book a demo
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-ink lg:hidden"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            {open ? (
              <path d="M2 2l14 14M16 2L2 16" />
            ) : (
              <path d="M1.5 4.5h15M1.5 9h15M1.5 13.5h15" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-border px-6 pb-6 lg:hidden">
          <div className="flex flex-col gap-4 pt-4">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-muted hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-lime px-5 py-2.5 text-center text-sm font-semibold text-base"
            >
              Book a demo
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

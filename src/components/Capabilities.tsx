import type { ReactNode } from 'react'

type Capability = {
  title: string
  description: string
  icon: ReactNode
}

const iconProps = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

const CAPABILITIES: Capability[] = [
  {
    title: '24/7 call answering',
    description:
      'Every inbound call is answered immediately, day or night, weekday or weekend — with no hold time.',
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </svg>
    ),
  },
  {
    title: 'Automated appointment booking',
    description:
      'Bookings sync in real time to your calendar or point-of-sale system, with confirmations sent automatically.',
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="4.5" width="18" height="16" rx="2" />
        <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
        <path d="m9 14.5 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Real-time FAQ resolution',
    description:
      'Location, hours, pricing, and common questions are answered instantly and consistently, every call.',
    icon: (
      <svg {...iconProps}>
        <path d="M12 17h.01" />
        <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.9.5-1 1-1 1.7" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
  },
  {
    title: 'Lead capture & routing',
    description:
      'New enquiries are captured in a structured format and routed to the right team or inbox automatically.',
    icon: (
      <svg {...iconProps}>
        <path d="M3 7l9 6 9-6" />
        <rect x="3" y="5" width="18" height="14" rx="2" />
      </svg>
    ),
  },
  {
    title: 'Urgent-call escalation',
    description:
      'Complex or time-sensitive calls are transferred to designated staff in real time, with full context.',
    icon: (
      <svg {...iconProps}>
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
        <path d="M10.3 3.9 2.4 18a1.5 1.5 0 0 0 1.3 2.2h16.6a1.5 1.5 0 0 0 1.3-2.2L13.7 3.9a1.5 1.5 0 0 0-2.6 0Z" />
      </svg>
    ),
  },
  {
    title: 'Monthly performance reporting',
    description:
      'Clear reports on call volume, answer rate, bookings, escalations, and cost-per-interaction — every month.',
    icon: (
      <svg {...iconProps}>
        <path d="M3 3v18h18" />
        <path d="M7 16v-4M12 16V8M17 16v-7" />
      </svg>
    ),
  },
]

export function Capabilities() {
  return (
    <section id="capabilities" className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-lime">What's included</p>
          <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            One agent. Every routine call, handled.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Each agent is configured around your actual services, booking rules, pricing,
            opening hours, and escalation points so conversations feel consistent and useful.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap) => (
            <div key={cap.title} className="card p-8 transition-colors hover:border-lime/30">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime/10 text-lime">
                {cap.icon}
              </div>
              <h3 className="font-display mt-5 text-lg font-semibold text-ink">{cap.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{cap.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

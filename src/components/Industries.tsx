import type { ReactNode } from 'react'

type Segment = {
  name: string
  volume: string
  pains: string
  icon: ReactNode
}

const iconProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

const SEGMENTS: Segment[] = [
  {
    name: 'Hair & beauty salons',
    volume: '15–40 calls / day',
    pains: 'Booking, rescheduling, and staff interrupted mid-service',
    icon: (
      <svg {...iconProps}>
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M20 4 8.5 15.5M8.5 8.5 20 20" />
      </svg>
    ),
  },
  {
    name: 'Restaurants & cafés',
    volume: '30–100 calls / day',
    pains: 'Reservations, orders, and overflow during peak meal periods',
    icon: (
      <svg {...iconProps}>
        <path d="M7 2v6a2 2 0 0 0 2 2v12M11 2v8M15 2v8a2 2 0 0 1-2 2M17 2v20" />
      </svg>
    ),
  },
  {
    name: 'Medical & dental clinics',
    volume: '20–60 calls / day',
    pains: 'Appointment scheduling, prescription queries, triage routing',
    icon: (
      <svg {...iconProps}>
        <path d="M9 2v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2V2" />
        <path d="M19 7v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V7" />
        <circle cx="18" cy="18" r="3" />
        <path d="M18 17v2M17 18h2" />
      </svg>
    ),
  },
  {
    name: 'Spas & wellness studios',
    volume: '10–30 calls / day',
    pains: 'Service bookings, package FAQs, gift voucher enquiries',
    icon: (
      <svg {...iconProps}>
        <path d="M12 22c4-2.5 7-6 7-10a7 7 0 0 0-14 0c0 4 3 7.5 7 10Z" />
        <path d="M12 13c1.5-1 2-2.5 2-4" />
      </svg>
    ),
  },
  {
    name: 'Automotive repair services',
    volume: '15–40 calls / day',
    pains: 'Quotation requests, job status updates, scheduling',
    icon: (
      <svg {...iconProps}>
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.2-3.2a4 4 0 0 1-5.8 5.8L7.7 19.3a2 2 0 0 1-2.8-2.8l8.2-8.2a4 4 0 0 1 5.8-5.8l-3.2 3.2Z" />
      </svg>
    ),
  },
  {
    name: 'Multi-location franchises',
    volume: '50–200+ calls / day',
    pains: 'Call consistency, inter-site routing, brand compliance',
    icon: (
      <svg {...iconProps}>
        <rect x="4" y="9" width="6" height="12" />
        <rect x="14" y="4" width="6" height="17" />
        <path d="M4 21h16M6.5 12h1M6.5 15h1M6.5 18h1M16.5 7h1M16.5 10h1M16.5 13h1M16.5 16h1" />
      </svg>
    ),
  },
]

export function Industries() {
  return (
    <section id="industries" className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-lime">Who we work with</p>
          <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Built for businesses that live on the phone.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            If your team gets regular inbound calls, runs repeatable booking workflows,
            and cannot cover every phone interaction during the day, an agent can remove
            a lot of operational pressure quickly.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SEGMENTS.map((seg) => (
            <div key={seg.name} className="card p-7">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-2 text-lime">
                  {seg.icon}
                </div>
                <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-faint">
                  {seg.volume}
                </span>
              </div>
              <h3 className="font-display mt-5 text-lg font-semibold text-ink">{seg.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{seg.pains}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-surface/60 p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-lime">Ideal client checklist</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              '15+ inbound calls per day during business hours',
              'Predictable, repeatable booking or ordering workflows',
              'Call abandonment during peak periods or after hours',
              'No full-time, dedicated reception function',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 text-sm text-muted">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 flex-shrink-0 text-lime">
                  <path d="m5 12 5 5L20 7" />
                </svg>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

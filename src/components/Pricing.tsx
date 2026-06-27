type Plan = {
  name: string
  price: string
  audience: string
  features: string[]
  highlight?: boolean
}

const PLANS: Plan[] = [
  {
    name: 'Starter',
    price: '249',
    audience: 'Single-outlet salons, cafés, and small service businesses',
    features: [
      'One AI voice agent',
      'Basic FAQ handling',
      'Automated appointment booking',
      'Email performance reports',
    ],
  },
  {
    name: 'Growth',
    price: '399',
    audience: 'Busy local businesses with regular, structured bookings',
    features: [
      'One to two AI voice agents',
      'Booking and FAQ workflows',
      'Calendar synchronisation',
      'Monthly review call',
    ],
    highlight: true,
  },
  {
    name: 'Pro',
    price: '699',
    audience: 'Multi-workflow businesses requiring system integrations',
    features: [
      'Up to three AI voice agents',
      'CRM or POS integration',
      'Custom workflow logic',
      'Priority support',
    ],
  },
  {
    name: 'Enterprise',
    price: '1,200+',
    audience: 'Multi-location operators or custom workflow requirements',
    features: [
      'Unlimited AI voice agents',
      'Bespoke workflow design',
      'Dedicated account management',
      'Service level agreement',
    ],
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="border-t border-border bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-lime">Pricing</p>
          <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Straightforward pricing for everyday call volume.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Most businesses start with a monthly plan and a one-time setup fee. The
            pricing is meant to be practical, predictable, and easy to compare against
            the cost of adding another front-desk role.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col p-7 ${
                plan.highlight
                  ? 'glow-card border-lime/30 ring-1 ring-lime/30'
                  : 'card'
              }`}
            >
              {plan.highlight && (
                <span className="mb-4 inline-flex w-fit items-center rounded-full bg-lime px-3 py-1 text-xs font-semibold text-base">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-xl font-semibold text-ink">{plan.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{plan.audience}</p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-sm font-medium text-faint">GBP</span>
                <span className="font-display text-4xl font-semibold text-ink">{plan.price}</span>
                <span className="text-sm text-faint">/month</span>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-muted">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 flex-shrink-0 text-lime">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-8 rounded-full px-5 py-3 text-center text-sm font-semibold transition-transform hover:-translate-y-0.5 ${
                  plan.highlight ? 'bg-lime text-base' : 'border border-border text-ink hover:border-lime/40 hover:text-lime'
                }`}
              >
                Get started
              </a>
            </div>
          ))}
        </div>

        <div className="card mt-10 grid gap-4 p-6 text-sm text-muted sm:grid-cols-2 sm:p-8">
          <p>
            <span className="font-semibold text-ink">Setup fee:</span> GBP 249–1,199
            depending on workflow complexity and integrations required.
          </p>
          <p>
            <span className="font-semibold text-ink">Overage &amp; add-ons:</span> per-minute
            overage rates and custom CRM, POS, or calendar integrations are quoted
            transparently before go-live.
          </p>
        </div>
      </div>
    </section>
  )
}

const POINTS = [
  {
    title: 'Provable return on investment',
    description:
      'No vague "AI automation" promises. Every report shows the specific number of bookings recovered, calls answered, and revenue protected — directly attributable to your agent.',
  },
  {
    title: 'Enterprise-grade voice infrastructure',
    description:
      'Built on established, commercially proven voice AI platforms — not experimental technology. Reliable call handling and natural-sounding speech from day one.',
  },
  {
    title: 'Humans always in the loop',
    description:
      'Every agent is configured with escalation rules and a human fallback. Urgent or sensitive calls reach your team — automatically and in real time.',
  },
  {
    title: 'Live in days, not months',
    description:
      'Standardised onboarding takes your agent from discovery call to fully operational in three to five business days.',
  },
]

export function WhyUs() {
  return (
    <section className="border-t border-border bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-lime">Why 80Hz</p>
            <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              We sell outcomes, not technology.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Your agent is purpose-configured for your business — its services,
              pricing, hours, and escalation protocols — and the results are reported
              in numbers your team already understands.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {POINTS.map((point, i) => (
              <div key={point.title} className="card p-7">
                <span className="font-display text-sm font-semibold text-lime">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display mt-3 text-lg font-semibold text-ink">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

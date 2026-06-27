const STEPS = [
  {
    step: '01',
    title: 'Discovery consultation',
    duration: '30 minutes',
    description:
      'We map your call types, booking workflows, FAQ inventory, escalation rules, and brand voice.',
  },
  {
    step: '02',
    title: 'Agent configuration',
    duration: '1–3 days',
    description:
      'Your agent is built on proven templates — conversational scripts, responses, and persona tailored to you.',
  },
  {
    step: '03',
    title: 'System integration',
    duration: 'As needed',
    description:
      'We connect your booking platform, calendar, or point-of-sale system where required.',
  },
  {
    step: '04',
    title: 'Quality assurance',
    duration: '48–72 hours',
    description:
      'Controlled test calls validate accuracy, edge cases, and escalation behaviour before go-live.',
  },
  {
    step: '05',
    title: 'Go-live activation',
    duration: '1 day',
    description:
      'Your number is provisioned or ported, the agent goes live, and your team is briefed on escalations.',
  },
  {
    step: '06',
    title: 'Post-launch review',
    duration: '2 weeks later',
    description:
      'We review early performance data together and fine-tune scripts based on real calls.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-border bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-lime">Onboarding</p>
            <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Usually live in three to five business days.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              A structured onboarding process gets your agent configured, tested, and ready
              to handle real calls without a long setup period.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.step} className="card relative p-7">
              <span className="font-display text-3xl font-semibold text-faint">{s.step}</span>
              <h3 className="font-display mt-4 text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
              <span className="mt-4 inline-flex items-center rounded-full border border-border px-3 py-1 text-xs font-medium text-faint">
                {s.duration}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

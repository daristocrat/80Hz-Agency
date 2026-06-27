const WITHOUT = [
  'Calls ring out during peak hours while staff are with customers',
  'After-hours enquiries go to voicemail and are often missed until the next day',
  'Bookings and simple requests are lost to the next business that answers',
  'A dedicated receptionist adds fixed monthly cost without giving much flexibility',
]

const WITH = [
  'Calls are answered promptly, day and night, even when your team is busy',
  'Routine bookings, FAQs, and standard enquiries are handled without interrupting staff',
  'Urgent or complex calls are passed through with context to the right person',
  'The monthly cost is modest compared with adding another part-time front-desk role',
]

export function Problem() {
  return (
    <section className="border-t border-border bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-lime">The problem</p>
          <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            A missed call usually means a missed booking.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            For service businesses, the phone is still one of the most important channels
            for enquiries and appointments. When calls are missed after hours or during busy
            periods, the result is often the same: a customer goes elsewhere, and your team
            spends more time chasing follow-ups than serving people.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-base/60 p-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-faint">Without 80Hz</p>
            <ul className="mt-5 space-y-4">
              {WITHOUT.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-faint" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="glow-card rounded-2xl border-lime/20 p-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-lime">With 80Hz</p>
            <ul className="mt-5 space-y-4">
              {WITH.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-lime" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

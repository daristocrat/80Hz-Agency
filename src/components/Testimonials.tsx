const TESTIMONIALS = [
  {
    quote:
      "We used to lose at least a few bookings every Saturday because the phone rang off the hook during cuts. Now those calls get answered and the chairs stay full. It paid for itself in the first month.",
    name: 'Sarah Mensah',
    role: 'Owner, The Cutting Room',
    initials: 'SM',
  },
  {
    quote:
      "I was nervous customers would hate talking to a machine. Most don't even notice — they just get a table booked or their question answered, and our staff aren't pulled off the floor every five minutes.",
    name: 'James Okafor',
    role: 'Manager, Riverside Bistro',
    initials: 'JO',
  },
  {
    quote:
      "Patients call after hours about appointments and prescriptions constantly. Now those get handled overnight, and anything urgent gets put straight through to us. Our front desk finally has breathing room.",
    name: 'Dr. Priya Nair',
    role: 'Practice Manager, Oakfield Dental',
    initials: 'PN',
  },
]

export function Testimonials() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-lime">From real conversations</p>
          <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Businesses like yours, getting their time back.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="card flex flex-col p-7">
              <blockquote className="flex-1 text-sm leading-relaxed text-muted">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-lime/10 text-sm font-semibold text-lime">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-faint">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

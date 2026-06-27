const TEAM_INITIALS = ['A', 'R', 'K']

export function About() {
  return (
    <section className="border-t border-border bg-surface/40">
      <div className="mx-auto max-w-4xl px-6 py-20 text-center lg:px-8 lg:py-24">
        <div className="flex justify-center">
          <div className="flex -space-x-3">
            {TEAM_INITIALS.map((letter) => (
              <span
                key={letter}
                className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-base bg-surface-2 text-sm font-semibold text-ink"
              >
                {letter}
              </span>
            ))}
          </div>
        </div>

        <h2 className="font-display mt-6 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          A small team, not a call centre.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted">
          We started 80Hz because too many good local businesses were losing
          customers to a phone nobody could answer in time. We configure, test, and
          tune every agent ourselves — and every client has a real person to call,
          not a support ticket. If something doesn't sound right, tell us and we'll
          fix it, usually the same day.
        </p>
      </div>
    </section>
  )
}

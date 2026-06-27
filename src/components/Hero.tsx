const STATS = [
  { value: '24/7', label: 'Call coverage' },
  { value: '<20s', label: 'Average answer time' },
  { value: '3–5 days', label: 'From kickoff to first live test' },
]

const WAVE = [0.3, 0.6, 1, 0.45, 0.8, 0.35, 0.7, 1, 0.5, 0.25, 0.65, 0.9]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden radial-fade">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 pb-24 pt-16 lg:grid-cols-2 lg:items-center lg:px-8 lg:pb-32 lg:pt-24">
        <div>
          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Keep your phone answering
            <br />
            when your team is busy.
            <br />
            <span className="text-gradient">Without adding headcount.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            We build voice agents for local service businesses that need to answer calls
            quickly, take bookings, and handle routine questions without adding another
            receptionist.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="rounded-full bg-lime px-6 py-3.5 text-sm font-semibold text-base transition-transform hover:-translate-y-0.5"
            >
              Book a free demo call
            </a>
            <a
              href="#pricing"
              className="rounded-full border border-border px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-lime/40 hover:text-lime"
            >
              View pricing
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-8 sm:max-w-md">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dd className="font-display text-2xl font-semibold text-ink sm:text-3xl">{stat.value}</dd>
                <dt className="mt-1 text-xs leading-snug text-faint">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="glow-card mx-auto max-w-md rounded-2xl p-6 shadow-2xl shadow-black/40 sm:p-8">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lime/15 text-lime">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M3.5 1.5a1 1 0 0 0-1 1v1.25c0 6.21 5.04 11.25 11.25 11.25h1.25a1 1 0 0 0 1-1v-2.4a1 1 0 0 0-.8-.98l-2.83-.57a1 1 0 0 0-1.05.43l-.62.93a8.3 8.3 0 0 1-4.16-4.16l.93-.62a1 1 0 0 0 .43-1.05l-.57-2.83a1 1 0 0 0-.98-.8H3.5Z" />
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">Incoming call</p>
                  <p className="text-xs text-faint">Bayside Dental · Front Desk Agent</p>
                </div>
              </div>
              <span className="rounded-full bg-lime/10 px-2.5 py-1 text-[11px] font-semibold text-lime">Live</span>
            </div>

            <div className="flex h-10 items-end justify-center gap-1 py-6">
              {WAVE.map((scale, i) => (
                <span
                  key={i}
                  className="w-1 rounded-full bg-lime/70 animate-wave"
                  style={{ height: `${scale * 40}px`, animationDelay: `${i * 0.08}s` }}
                />
              ))}
            </div>

            <div className="space-y-3">
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-surface-2 px-4 py-2.5 text-sm text-ink">
                Hi, thanks for calling Bayside Dental — how can I help today?
              </div>
              <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-lime/10 px-4 py-2.5 text-sm text-ink">
                I need to move my cleaning appointment to Friday afternoon.
              </div>
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-surface-2 px-4 py-2.5 text-sm text-ink">
                Sure — Friday 2:30pm with Dr. Lin is open. I've rebooked you and sent
                a confirmation text.
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-border pt-4 text-xs text-faint">
              <div>
                <p className="text-ink font-semibold">Booking synced</p>
                <p>Calendar updated instantly</p>
              </div>
              <div>
                <p className="text-ink font-semibold">Escalation: none</p>
                <p>Routine enquiry resolved</p>
              </div>
            </div>
          </div>

          <div className="absolute -right-6 -top-6 hidden h-24 w-24 rounded-full bg-cyan/10 blur-2xl sm:block" />
          <div className="absolute -bottom-10 -left-10 hidden h-32 w-32 rounded-full bg-lime/15 blur-3xl sm:block" />
        </div>
      </div>
    </section>
  )
}

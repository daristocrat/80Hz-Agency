export function CTA() {
  return (
    <section id="contact" className="border-t border-border radial-fade">
      <div className="mx-auto max-w-4xl px-6 py-20 text-center lg:px-8 lg:py-28">
        <p className="text-sm font-semibold uppercase tracking-wider text-lime">Get started</p>
        <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
          Let’s talk through the calls your team is already handling.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted">
          Book a short, no-obligation call. We’ll look at your typical call volume,
          booking flow, and the tasks that usually get missed when staff are busy.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:hello@80hzagency.com?subject=Book%20a%20demo"
            className="rounded-full bg-lime px-7 py-3.5 text-sm font-semibold text-base transition-transform hover:-translate-y-0.5"
          >
            Book a free demo call
          </a>
          <a
            href="#pricing"
            className="rounded-full border border-border px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-lime/40 hover:text-lime"
          >
            Compare plans
          </a>
        </div>

        <div className="mx-auto mt-14 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: 'Email', value: 'hello@80hzagency.com' },
            { label: 'Response time', value: 'Within one business day' },
            { label: 'First step', value: '30-minute discovery call' },
          ].map((item) => (
            <div key={item.label} className="card p-5">
              <p className="text-xs uppercase tracking-wider text-faint">{item.label}</p>
              <p className="mt-1 text-sm font-semibold text-ink">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { useMemo, useState } from 'react'

const STARTER_RETAINER = 249
const PLAN_OPTIONS = [
  { name: 'Starter', monthlyCost: 249, includedCalls: 300, overageRate: 0.35 },
  { name: 'Growth', monthlyCost: 399, includedCalls: 1000, overageRate: 0.25 },
  { name: 'Pro', monthlyCost: 699, includedCalls: 2500, overageRate: 0.18 },
  { name: 'Enterprise', monthlyCost: 1200, includedCalls: 5000, overageRate: 0.12 },
]

export function Calculator() {
  const [missedCalls, setMissedCalls] = useState(8)
  const [bookingValue, setBookingValue] = useState(45)
  const [conversionRate, setConversionRate] = useState(30)
  const [monthlyCalls, setMonthlyCalls] = useState(500)

  const { monthlyLoss, annualLoss, recovered, netGain } = useMemo(() => {
    const monthlyMissed = missedCalls * 30
    const monthlyLoss = monthlyMissed * (conversionRate / 100) * bookingValue
    const annualLoss = monthlyLoss * 12
    const recovered = monthlyLoss * 0.7
    const netGain = recovered - STARTER_RETAINER
    return { monthlyLoss, annualLoss, recovered, netGain }
  }, [missedCalls, bookingValue, conversionRate])

  const planEstimates = useMemo(
    () =>
      PLAN_OPTIONS.map((plan) => {
        const overageCalls = Math.max(0, monthlyCalls - plan.includedCalls)
        const overageCost = overageCalls * plan.overageRate
        const totalCost = plan.monthlyCost + overageCost

        return {
          ...plan,
          overageCalls,
          overageCost,
          totalCost,
          averageCostPerCall: monthlyCalls > 0 ? totalCost / monthlyCalls : 0,
        }
      }),
    [monthlyCalls],
  )

  const recommendedPlan =
    PLAN_OPTIONS.find((plan) => monthlyCalls <= plan.includedCalls) ?? PLAN_OPTIONS[PLAN_OPTIONS.length - 1]
  const recommendedEstimate =
    planEstimates.find((plan) => plan.name === recommendedPlan.name) ?? planEstimates[planEstimates.length - 1]

  const fmt = (n: number, maximumFractionDigits = 0) =>
    new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
      maximumFractionDigits,
    }).format(Math.max(0, n))

  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-lime">Cost calculators</p>
          <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            See what missed calls and call volume mean for your monthly spend.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Adjust the figures to match your business. The numbers update instantly.
          </p>
        </div>

        <div className="mt-12 grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-8">
            <div className="card space-y-8 p-7 sm:p-8">
              <Slider
                label="Missed calls per day"
                value={missedCalls}
                min={1}
                max={50}
                step={1}
                suffix=" calls"
                onChange={setMissedCalls}
              />
              <Slider
                label="Average booking / order value"
                value={bookingValue}
                min={10}
                max={300}
                step={5}
                prefix="GBP "
                onChange={setBookingValue}
              />
              <Slider
                label="Estimated conversion rate"
                value={conversionRate}
                min={5}
                max={75}
                step={5}
                suffix="%"
                onChange={setConversionRate}
              />
            </div>

            <div className="card space-y-6 p-7 sm:p-8">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-lime">Plan recommendation</p>
                <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-ink">
                  Estimate total cost from monthly call volume.
                </h3>
              </div>

              <Slider
                label="Monthly inbound calls"
                value={monthlyCalls}
                min={50}
                max={8000}
                step={50}
                suffix=" calls"
                onChange={setMonthlyCalls}
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-surface-2 p-4">
                  <p className="text-xs uppercase tracking-wider text-faint">Recommended plan</p>
                  <p className="font-display mt-1 text-2xl font-semibold text-ink">{recommendedEstimate.name}</p>
                </div>
                <div className="rounded-xl bg-lime/10 p-4">
                  <p className="text-xs uppercase tracking-wider text-faint">Approx total cost</p>
                  <p className="font-display mt-1 text-2xl font-semibold text-lime">
                    {fmt(recommendedEstimate.totalCost)}
                  </p>
                </div>
              </div>

              <div className="grid gap-3">
                {planEstimates.map((plan) => {
                  const isRecommended = plan.name === recommendedEstimate.name

                  return (
                    <div
                      key={plan.name}
                      className={`rounded-xl border p-4 ${
                        isRecommended ? 'border-lime/50 bg-lime/10' : 'border-border bg-surface/50'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="font-display text-lg font-semibold text-ink">{plan.name}</p>
                          <p className="mt-1 text-xs text-faint">
                            Includes {plan.includedCalls.toLocaleString()} calls, then {fmt(plan.overageRate, 2)} per
                            call
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-display text-xl font-semibold text-ink">{fmt(plan.totalCost)}</p>
                          <p className="text-xs text-faint">{fmt(plan.averageCostPerCall, 2)} / call</p>
                        </div>
                      </div>
                      {isRecommended && (
                        <p className="mt-3 text-sm font-medium text-lime">
                          Suggested for around {monthlyCalls.toLocaleString()} calls per month.
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>

              <div className="rounded-xl border border-border bg-surface/50 p-4 text-sm text-muted">
                For {monthlyCalls.toLocaleString()} calls per month, the approximate monthly total is{' '}
                <span className="font-semibold text-ink">{fmt(recommendedEstimate.totalCost)}</span> on the{' '}
                <span className="font-semibold text-ink">{recommendedEstimate.name}</span> plan.
              </div>
            </div>
          </div>

          <div className="glow-card flex flex-col justify-between rounded-2xl p-7 sm:p-8">
            <div>
              <p className="text-sm font-medium text-muted">Estimated revenue lost to missed calls</p>
              <p className="font-display mt-2 text-4xl font-semibold text-ink sm:text-5xl">
                {fmt(monthlyLoss)}
                <span className="text-lg font-medium text-faint"> / month</span>
              </p>
              <p className="mt-1 text-sm text-faint">{fmt(annualLoss)} per year</p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-faint">If 80Hz recovers 70%</p>
                <p className="font-display mt-1 text-2xl font-semibold text-lime">{fmt(recovered)}</p>
                <p className="text-xs text-faint">recovered revenue / month</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-faint">Starter plan retainer</p>
                <p className="font-display mt-1 text-2xl font-semibold text-ink">{fmt(STARTER_RETAINER)}</p>
                <p className="text-xs text-faint">fixed monthly cost</p>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-lime/10 p-4 text-sm text-ink">
              Estimated net monthly gain on the Starter plan:{' '}
              <span className="font-display font-semibold text-lime">{fmt(netGain)}</span>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-faint">
              Illustrative estimate for planning purposes only. Your monthly performance report will show your actual
              figures.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  prefix = '',
  suffix = '',
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  prefix?: string
  suffix?: string
  onChange: (value: number) => void
}) {
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <label className="text-sm font-medium text-muted">{label}</label>
        <span className="font-display text-right text-lg font-semibold text-ink">
          {prefix}
          {value}
          {suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-surface-2 accent-lime"
      />
    </div>
  )
}

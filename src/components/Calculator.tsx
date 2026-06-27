import { useMemo, useState } from 'react'

const STARTER_RETAINER = 249
const PLAN_OPTIONS = [
  { name: 'Starter', monthlyCost: 249 },
  { name: 'Growth', monthlyCost: 399 },
  { name: 'Pro', monthlyCost: 699 },
  { name: 'Enterprise', monthlyCost: 1200 },
]

export function Calculator() {
  const [missedCalls, setMissedCalls] = useState(8)
  const [bookingValue, setBookingValue] = useState(45)
  const [conversionRate, setConversionRate] = useState(30)
  const [selectedPlan, setSelectedPlan] = useState('Growth')
  const [monthlyCalls, setMonthlyCalls] = useState(500)

  const { monthlyLoss, annualLoss, recovered, netGain } = useMemo(() => {
    const monthlyMissed = missedCalls * 30
    const monthlyLoss = monthlyMissed * (conversionRate / 100) * bookingValue
    const annualLoss = monthlyLoss * 12
    const recovered = monthlyLoss * 0.7
    const netGain = recovered - STARTER_RETAINER
    return { monthlyLoss, annualLoss, recovered, netGain }
  }, [missedCalls, bookingValue, conversionRate])

  const selectedPlanCost =
    PLAN_OPTIONS.find((plan) => plan.name === selectedPlan)?.monthlyCost ?? PLAN_OPTIONS[1].monthlyCost
  const averageCostPerCall = monthlyCalls > 0 ? selectedPlanCost / monthlyCalls : 0
  const costPer100Calls = averageCostPerCall * 100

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
                <p className="text-sm font-semibold uppercase tracking-wider text-lime">Average plan cost by call volume</p>
                <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-ink">
                  Estimate the cost of a plan per call.
                </h3>
              </div>

              <label className="block">
                <span className="text-sm font-medium text-muted">Choose a plan</span>
                <select
                  value={selectedPlan}
                  onChange={(e) => setSelectedPlan(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-border bg-base px-4 py-3 text-sm text-ink outline-none focus:border-lime"
                >
                  {PLAN_OPTIONS.map((plan) => (
                    <option key={plan.name} value={plan.name}>
                      {plan.name} — {fmt(plan.monthlyCost)} / month
                    </option>
                  ))}
                </select>
              </label>

              <Slider
                label="Monthly inbound calls"
                value={monthlyCalls}
                min={50}
                max={5000}
                step={50}
                suffix=" calls"
                onChange={setMonthlyCalls}
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-surface-2 p-4">
                  <p className="text-xs uppercase tracking-wider text-faint">Plan monthly cost</p>
                  <p className="font-display mt-1 text-2xl font-semibold text-ink">{fmt(selectedPlanCost)}</p>
                </div>
                <div className="rounded-xl bg-lime/10 p-4">
                  <p className="text-xs uppercase tracking-wider text-faint">Average cost per call</p>
                  <p className="font-display mt-1 text-2xl font-semibold text-lime">{fmt(averageCostPerCall, 2)}</p>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-surface/50 p-4 text-sm text-muted">
                At {monthlyCalls.toLocaleString()} calls per month, this plan works out to about{' '}
                <span className="font-semibold text-ink">{fmt(costPer100Calls, 2)}</span> per 100 calls.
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
              Illustrative estimate for planning purposes only. Your monthly performance
              report will show your actual figures.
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
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-muted">{label}</label>
        <span className="font-display text-lg font-semibold text-ink">
          {prefix}{value}{suffix}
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

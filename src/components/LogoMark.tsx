const BARS = [0.4, 0.85, 1, 0.6, 0.3]

export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span className="flex h-8 w-8 items-center justify-center gap-[3px] rounded-lg bg-surface-2 ring-1 ring-border">
        {BARS.map((scale, i) => (
          <span
            key={i}
            className="w-[2.5px] rounded-full bg-lime"
            style={{ height: `${scale * 16}px` }}
          />
        ))}
      </span>
      <span className="font-display text-lg font-semibold tracking-tight text-ink">
        80Hz <span className="text-muted font-normal">Agency</span>
      </span>
    </div>
  )
}

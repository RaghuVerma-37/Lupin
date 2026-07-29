import { Counter } from '@/components/ui/Counter'
import { Reveal } from '@/components/ui/Reveal'
import { METRICS } from '@/data/site'

/**
 * Four readouts on a single instrument strip. The hairlines between cells
 * come from a 1px grid gap, so they hold at every breakpoint.
 */
export function Metrics() {
  return (
    <section aria-label="Operating metrics" className="relative border-y border-line bg-canvas">
      {/* `bg-line` sits on the grid, not the section, so the 1px gaps read as
          hairlines without tinting the gutters beside the container. */}
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-line lg:grid-cols-4">
        {METRICS.map((metric, index) => (
          <Reveal
            key={metric.label}
            delay={index * 0.08}
            className="group bg-canvas px-6 py-12 transition-colors duration-300 hover:bg-surface sm:px-8 lg:px-10 lg:py-14"
          >
            {/* Graduation marks above each readout. */}
            <div
              aria-hidden
              className="tick-rail h-1.5 w-12 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
            />

            <div className="mt-6 font-mono text-4xl font-medium tracking-tight text-ink tabular-nums sm:text-5xl">
              {metric.display ?? (
                <Counter
                  value={metric.value ?? 0}
                  decimals={metric.decimals}
                  suffix={metric.suffix}
                />
              )}
            </div>

            <div className="mt-3 font-mono text-[0.6875rem] tracking-[0.16em] text-faint uppercase">
              {metric.label}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

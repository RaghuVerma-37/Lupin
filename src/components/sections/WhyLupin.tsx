import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { FEATURES } from '@/data/site'
import { pad } from '@/lib/utils'

/**
 * Deliberately flat cells rather than cards — the services grid above
 * already spends that shape, and repeating it would flatten the page.
 */
export function WhyLupin() {
  return (
    <Section id="why" className="border-t border-line bg-surface/20">
      <SectionHeader
        eyebrow="Why Lupin"
        title="Built for teams where accuracy is the product"
        description="Every engagement is measured, reviewed, and staffed by people who understand the domain."
      />

      <div className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature, index) => (
          <Reveal
            key={feature.title}
            delay={(index % 3) * 0.07}
            className="group relative bg-canvas p-8 transition-colors duration-300 hover:bg-surface lg:p-9"
          >
            <div className="flex items-center justify-between">
              <feature.icon
                className="h-5 w-5 text-muted transition-colors duration-300 group-hover:text-signal"
                strokeWidth={1.6}
              />
              <span className="font-mono text-[0.6875rem] text-faint">{pad(index + 1)}</span>
            </div>

            <h3 className="mt-8 text-lg font-medium tracking-[-0.01em] text-ink">
              {feature.title}
            </h3>
            <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
              {feature.description}
            </p>

            {/* Bottom edge lights up, echoing the card treatment without repeating it. */}
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-signal/50 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
            />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

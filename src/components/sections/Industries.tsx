import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { INDUSTRIES } from '@/data/site'

export function Industries() {
  return (
    <Section id="industries" className="border-t border-line bg-surface/20">
      <SectionHeader
        eyebrow="Industries"
        title="Domain depth where the stakes are highest"
        align="center"
      />

      <div className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {INDUSTRIES.map((industry, index) => (
          <Reveal key={industry.name} delay={(index % 4) * 0.06}>
            <div className="group flex h-full items-center gap-3.5 rounded-md border border-line bg-canvas px-4 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-signal/40 hover:bg-elevated sm:px-5">
              <industry.icon
                className="h-[1.125rem] w-[1.125rem] shrink-0 text-faint transition-colors duration-300 group-hover:text-signal"
                strokeWidth={1.6}
              />
              <span className="text-sm text-ink">{industry.name}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

import { Card } from '@/components/ui/Card'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SERVICES } from '@/data/site'

export function Services() {
  return (
    <Section id="services">
      <SectionHeader
        eyebrow="Services"
        title="Six channels of human expertise"
        description="Plug expert humans into the parts of your pipeline where judgement still beats automation."
      />

      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, index) => (
          <Reveal key={service.title} delay={(index % 3) * 0.08}>
            <Card className="h-full p-7">
              <div className="flex items-start justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line bg-elevated text-muted transition-colors duration-300 group-hover:border-signal/40 group-hover:text-signal">
                  <service.icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <span className="mt-1 mr-8 font-mono text-[0.6875rem] tracking-[0.14em] text-faint">
                  {service.channel}
                </span>
              </div>

              <h3 className="mt-7 text-xl font-medium tracking-[-0.015em] text-ink">
                {service.title}
              </h3>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
                {service.description}
              </p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

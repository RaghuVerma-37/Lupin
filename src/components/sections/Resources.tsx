import { ArrowUpRight } from 'lucide-react'

import { Card } from '@/components/ui/Card'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { RESOURCES } from '@/data/site'

export function Resources() {
  return (
    <Section id="resources">
      <SectionHeader
        eyebrow="Resources"
        title="How we think about evaluation work"
        description="Notes, studies, and playbooks from the teams doing this every day."
      />

      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {RESOURCES.map((resource, index) => (
          <Reveal key={resource.title} delay={index * 0.09}>
            <a
              href="#resources"
              className="block h-full rounded-lg focus-visible:outline-none"
              aria-label={`${resource.title} — ${resource.description}`}
            >
              <Card className="flex h-full flex-col p-7">
                <resource.icon
                  className="h-5 w-5 text-muted transition-colors duration-300 group-hover:text-signal"
                  strokeWidth={1.6}
                />

                <h3 className="mt-7 text-xl font-medium tracking-[-0.015em] text-ink">
                  {resource.title}
                </h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">
                  {resource.description}
                </p>

                <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
                  <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-faint uppercase">
                    {resource.meta}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-faint transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal" />
                </div>
              </Card>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

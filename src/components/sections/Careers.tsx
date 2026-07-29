import { ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { CAREER_TRACKS } from '@/data/site'

export function Careers() {
  return (
    <Section id="careers" className="border-t border-line bg-surface/20">
      <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal>
          <Eyebrow>Careers</Eyebrow>

          <h2 className="text-headline mt-6 font-medium text-balance text-ink">
            Get paid for what you actually know
          </h2>

          <p className="mt-7 text-base leading-relaxed text-muted sm:text-lg">
            We hire specialists — not generalists moonlighting as one. If you have real depth in a
            field and an eye for where machines get things wrong, your judgement is the product.
          </p>

          <Button href="#contact" variant="secondary" size="lg" className="mt-9">
            View Opportunities
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
          </Button>
        </Reveal>

        <Reveal delay={0.12}>
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
            {CAREER_TRACKS.map((track) => (
              <li
                key={track.name}
                className="group flex items-center gap-4 bg-canvas px-6 py-6 transition-colors duration-300 hover:bg-elevated"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line text-muted transition-colors duration-300 group-hover:border-signal/40 group-hover:text-signal">
                  <track.icon className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.6} />
                </span>
                <span>
                  <span className="block text-[0.9375rem] font-medium text-ink">{track.name}</span>
                  <span className="mt-0.5 block text-[0.8125rem] text-faint">{track.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}

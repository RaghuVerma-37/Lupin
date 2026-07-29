import { Eyebrow } from '@/components/ui/Eyebrow'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { COMPANY } from '@/data/site'

const PRINCIPLES = [
  {
    title: 'Expertise over volume',
    body: 'A smaller team of real specialists beats a large pool of generalists on every task that matters.',
  },
  {
    title: 'Measured, not asserted',
    body: 'Agreement scores, reviewer notes, and adjudication trails ship with the data.',
  },
  {
    title: 'Partners, not vendors',
    body: 'We learn your rubric once and keep improving it across model generations.',
  },
]

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <Reveal>
          <Eyebrow>About</Eyebrow>

          <h2 className="text-headline mt-6 font-medium text-balance text-ink">
            The hardest problems in AI are judgement problems
          </h2>

          <div className="mt-7 space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            <p>
              Deciding what a good answer looks like, spotting where a model is confidently wrong,
              and knowing which edge cases actually matter — none of that is a compute problem. It
              takes people who understand the domain.
            </p>
            <p>
              Lupin supplies that layer. We work as an extension of your team across data
              operations, model evaluation, and AI quality assurance, so the humans in your loop are
              as rigorous as the systems they are training.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="relative h-full rounded-lg border border-line bg-surface/50 p-8 sm:p-10">
            <div aria-hidden className="tick-rail h-1.5 w-16 opacity-60" />

            <p className="mt-7 text-lg leading-snug font-medium text-balance text-ink sm:text-xl">
              {COMPANY.mission}
            </p>

            {/* Dividers rather than stacked translucent panels — layering two
                `bg-surface/50` fills would composite into a visible box. */}
            <dl className="mt-10 divide-y divide-line border-t border-line">
              {PRINCIPLES.map((principle) => (
                <div key={principle.title} className="py-5">
                  <dt className="font-mono text-[0.6875rem] tracking-[0.16em] text-signal uppercase">
                    {principle.title}
                  </dt>
                  <dd className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                    {principle.body}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

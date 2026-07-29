import { motion } from 'framer-motion'

import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Reveal } from '@/components/ui/Reveal'
import { LIFECYCLE } from '@/data/site'
import { pad } from '@/lib/utils'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

/**
 * Horizontal rail on desktop, vertical on mobile. The rule itself is the
 * top border of each cell, so the line is always exactly continuous.
 */
export function Lifecycle() {
  const reduced = usePrefersReducedMotion()

  return (
    <Section id="lifecycle">
      <SectionHeader
        eyebrow="AI Lifecycle"
        title="Support at every stage, not just the labelling step"
        description="Lupin plugs into the whole loop — from the first collected sample to the model you are monitoring in production."
      />

      <div className="relative mt-20">
        {/* Teal wavefront tracing the rail, drawn once on entry. */}
        <motion.span
          aria-hidden
          className="absolute inset-x-0 top-0 hidden h-px origin-left bg-linear-to-r from-signal via-signal/50 to-transparent md:block"
          initial={reduced ? undefined : { scaleX: 0 }}
          whileInView={reduced ? undefined : { scaleX: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.7, ease: [0.16, 1, 0.3, 1] }}
        />

        <ol className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6">
          {LIFECYCLE.map((stage, index) => (
            <Reveal
              as="li"
              key={stage.label}
              delay={index * 0.09}
              className="group relative border-l border-line pt-1 pb-10 pl-7 last:pb-0 md:border-l-0 md:border-t md:pt-8 md:pr-5 md:pb-0 md:pl-0"
            >
              {/* Node sits on the rail: left edge on mobile, top edge on desktop. */}
              <span
                aria-hidden
                className="absolute top-1.5 left-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-line-strong bg-canvas transition-[background-color,border-color,transform] duration-300 group-hover:scale-125 group-hover:border-signal group-hover:bg-signal md:top-0 md:translate-x-0 md:-translate-y-1/2"
              />

              <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-faint">
                {pad(index + 1)}
              </span>

              <h3 className="mt-2.5 text-lg font-medium tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-signal">
                {stage.label}
              </h3>

              <p className="mt-1.5 max-w-[22ch] text-sm leading-relaxed text-muted">{stage.note}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  )
}

import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { SignalGrid } from '@/components/visuals/SignalGrid'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

const EASE = [0.16, 1, 0.3, 1] as const

/** Staggered load sequence — the page assembles itself once, then settles. */
function useEntrance() {
  const reduced = usePrefersReducedMotion()

  return (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.85, delay, ease: EASE },
        }
}

/**
 * The measurement bracket under "Human Intelligence" — the headline states
 * the thesis and the rule underneath measures it.
 */
function MeasuredSpan({ children }: { children: string }) {
  const reduced = usePrefersReducedMotion()

  return (
    // Below `sm` the phrase is allowed to wrap and the bracket is dropped —
    // at 390px a no-wrap span would push the headline off-screen.
    <span className="relative inline-block sm:whitespace-nowrap">
      {children}
      <motion.span
        aria-hidden
        className="absolute -bottom-2 left-0 hidden h-px w-full origin-left bg-signal/70 sm:block"
        initial={reduced ? undefined : { scaleX: 0 }}
        animate={reduced ? undefined : { scaleX: 1 }}
        transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
      />
      {/* End caps rise from the rule into the descender space, so they never
          collide with the line below. */}
      <span aria-hidden className="absolute -bottom-2 left-0 hidden h-2.5 w-px bg-signal/70 sm:block" />
      <span aria-hidden className="absolute right-0 -bottom-2 hidden h-2.5 w-px bg-signal/70 sm:block" />
    </span>
  )
}

export function Hero() {
  const entrance = useEntrance()

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Layered background: graph field, live network, then a vignette so
          the type never fights the animation for contrast. */}
      <div aria-hidden className="absolute inset-0">
        <div className="grid-field absolute inset-0 opacity-[0.55] mask-[radial-gradient(ellipse_at_50%_35%,black,transparent_72%)]" />
        <SignalGrid className="opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(79,209,197,0.09),transparent_58%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(8,9,10,0.86),rgba(8,9,10,0.35)_45%,transparent_75%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-canvas" />
      </div>

      <div className="relative mx-auto flex min-h-[92svh] w-full max-w-6xl flex-col justify-center px-6 pt-32 pb-24 sm:px-8 lg:px-10">
        <motion.div {...entrance(0.05)}>
          <Eyebrow>Human Intelligence for Frontier AI</Eyebrow>
        </motion.div>

        <motion.h1
          {...entrance(0.15)}
          className="text-display mt-8 max-w-5xl font-medium text-balance text-ink"
        >
          The <MeasuredSpan>Human Intelligence</MeasuredSpan> Layer Behind Modern AI
        </motion.h1>

        <motion.p
          {...entrance(0.28)}
          className="mt-10 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
        >
          Lupin helps AI companies build more capable, reliable, and production-ready AI systems
          through expert human intelligence, data operations, and model evaluation.
        </motion.p>

        <motion.div {...entrance(0.4)} className="mt-11 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button href="#contact" size="lg">
            Talk to an Expert
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
          </Button>
          <Button href="#services" variant="secondary" size="lg">
            Explore Services
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </Button>
        </motion.div>

        {/* Live status readout — the instrument panel's baseline. */}
        <motion.div
          {...entrance(0.55)}
          className="mt-16 flex items-center gap-3 font-mono text-[0.6875rem] tracking-[0.14em] text-faint uppercase"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-signal opacity-70 animate-[pulse-node_2.4s_ease-in-out_infinite]" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
          </span>
          Operations live · 40+ languages · 24/7 coverage
        </motion.div>
      </div>
    </section>
  )
}

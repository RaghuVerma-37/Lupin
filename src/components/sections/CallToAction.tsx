import { ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { TickRail } from '@/components/ui/TickRail'

export function CallToAction() {
  return (
    <section className="relative overflow-hidden border-y border-line">
      <div aria-hidden className="absolute inset-0">
        <div className="grid-field absolute inset-0 opacity-40 mask-[radial-gradient(ellipse_at_50%_50%,black,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(79,209,197,0.14),transparent_60%)]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 py-28 text-center sm:px-8 md:py-36">
        <Reveal>
          <TickRail className="mx-auto w-40" />

          <h2 className="text-headline mt-10 font-medium text-balance text-ink">
            Let&rsquo;s Build Better AI Together.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Tell us what you are building and where the quality bar sits. We will show you what an
            expert human layer changes.
          </p>

          <div className="mt-10 flex justify-center">
            <Button href="#contact" size="lg">
              Start a Conversation
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

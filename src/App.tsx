import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { About } from '@/components/sections/About'
import { CallToAction } from '@/components/sections/CallToAction'
import { Careers } from '@/components/sections/Careers'
import { Contact } from '@/components/sections/Contact'
import { Hero } from '@/components/sections/Hero'
import { Industries } from '@/components/sections/Industries'
import { Lifecycle } from '@/components/sections/Lifecycle'
import { Metrics } from '@/components/sections/Metrics'
import { Resources } from '@/components/sections/Resources'
import { Services } from '@/components/sections/Services'
import { WhyLupin } from '@/components/sections/WhyLupin'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:rounded-md focus:bg-signal focus:px-4 focus:py-2 focus:text-sm focus:text-canvas"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <Metrics />
        <Services />
        <WhyLupin />
        <Lifecycle />
        <Industries />
        <About />
        <Careers />
        <Resources />
        <CallToAction />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

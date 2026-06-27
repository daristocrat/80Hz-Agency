import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Problem } from './components/Problem'
import { Capabilities } from './components/Capabilities'
import { HowItWorks } from './components/HowItWorks'
import { Industries } from './components/Industries'
import { Testimonials } from './components/Testimonials'
import { Pricing } from './components/Pricing'
import { Calculator } from './components/Calculator'
import { WhyUs } from './components/WhyUs'
import { About } from './components/About'
import { CTA } from './components/CTA'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-base text-ink">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Capabilities />
        <HowItWorks />
        <Industries />
        <Testimonials />
        <Pricing />
        <Calculator />
        <WhyUs />
        <About />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default App

import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import MarqueeStrip from '../components/MarqueeStrip'
import Features from '../components/Features'
import HowItWorks from '../components/HowItWorks'
import Stats from '../components/Stats'
import Security from '../components/Security'
import CTASection from '../components/CTASection'
import Footer from '../components/Footer'

export default function LandingPage() {
  return (
    <div className="min-h-screen" style={{ background: '#121414' }}>
      <Navbar />
      <Hero />
      <MarqueeStrip />
      <Features />
      <HowItWorks />
      <Stats />
      <Security />
      <CTASection />
      <Footer />
    </div>
  )
}

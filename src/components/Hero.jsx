import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import BlockchainNodes from './BlockchainNodes'

gsap.registerPlugin(ScrollTrigger)

const words = ['The', 'Future', 'of', 'Academic', 'Trust']

function CertPreviewCard() {
  return (
    <motion.div
      animate={{ y: [0, -18, 0] }}
      transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity }}
      className="relative w-full max-w-[380px] mx-auto"
    >
      {/* Glow halo */}
      <div className="absolute -inset-4 rounded-3xl opacity-40 blur-2xl"
        style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.5), rgba(139,92,246,0.4))' }} />

      {/* Card */}
      <div className="relative rounded-2xl p-6 glow-border overflow-hidden"
        style={{ background: 'linear-gradient(145deg, rgba(26,29,31,0.97), rgba(33,37,41,0.97))' }}>

        {/* Shimmer stripe */}
        <div className="absolute inset-x-0 top-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.6), rgba(139,92,246,0.6), transparent)' }} />

        {/* Header row */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm"
              style={{ background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)' }}>
              MIT
            </div>
            <div>
              <div className="text-primary font-semibold text-sm">MIT</div>
              <div className="text-muted text-xs">Massachusetts Institute of Technology</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
            style={{ background: 'rgba(34,197,94,0.12)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.2)' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Verified
          </div>
        </div>

        {/* Title */}
        <div className="mb-4">
          <div className="text-xs text-muted uppercase tracking-widest mb-1">Certificate of Achievement</div>
          <div className="text-lg font-bold text-primary">Bachelor of Computer Science</div>
          <div className="text-muted text-sm mt-0.5">Awarded to</div>
          <div className="text-primary font-semibold mt-0.5">Alexandra J. Thompson</div>
        </div>

        {/* Details grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="text-muted text-xs mb-1">Issued Date</div>
            <div className="text-primary text-sm font-medium">May 2026</div>
          </div>
          <div className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="text-muted text-xs mb-1">GPA</div>
            <div className="text-primary text-sm font-medium">3.94 / 4.00</div>
          </div>
        </div>

        {/* Blockchain hash */}
        <div className="rounded-xl p-3" style={{ background: 'rgba(59,130,246,0.05)', border: '1px solid rgba(59,130,246,0.15)' }}>
          <div className="text-xs text-muted mb-1 flex items-center gap-1.5">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M5 1L9 3.5V6.5L5 9L1 6.5V3.5L5 1Z" stroke="#3B82F6" strokeWidth="1" fill="none"/>
            </svg>
            Blockchain Hash
          </div>
          <div className="font-mono text-xs" style={{ color: '#60A5FA' }}>
            0x1a2b3c4d...f8e9a0b1
          </div>
        </div>

        {/* Network badge */}
        <div className="flex items-center justify-between mt-4 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-center gap-1.5 text-xs text-muted">
            <div className="w-2 h-2 rounded-full" style={{ background: '#8B5CF6' }} />
            Ethereum Sepolia
          </div>
          <div className="flex items-center gap-1.5 text-xs" style={{ color: '#60A5FA' }}>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M1 5H9M6 2L9 5L6 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            View on Explorer
          </div>
        </div>
      </div>

      {/* Small floating cards */}
      <motion.div
        animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
        transition={{ duration: 4, ease: 'easeInOut', repeat: Infinity, delay: 1 }}
        className="absolute -top-6 -right-6 px-3 py-2 rounded-xl text-xs font-medium"
        style={{ background: 'rgba(26,29,31,0.95)', border: '1px solid rgba(59,130,246,0.3)', boxShadow: '0 8px 24px rgba(0,0,0,0.4)' }}
      >
        <span className="text-green-400">OK</span> <span className="text-primary ml-1">Immutable Record</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0], x: [0, -4, 0] }}
        transition={{ duration: 5, ease: 'easeInOut', repeat: Infinity, delay: 2 }}
        className="absolute -bottom-4 -left-4 px-3 py-2 rounded-xl text-xs font-medium"
        style={{ background: 'rgba(26,29,31,0.95)', border: '1px solid rgba(139,92,246,0.3)', boxShadow: '0 8px 24px rgba(0,0,0,0.4)' }}
      >
        <span style={{ color: '#8B5CF6' }}>IPFS</span> <span className="text-primary ml-1">Stored</span>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const heroRef    = useRef(null)
  const layer1Ref  = useRef(null)
  const layer2Ref  = useRef(null)
  const layer3Ref  = useRef(null)
  const contentRef = useRef(null)
  const navigate   = useNavigate()

  // Parallax + fade-out on scroll
  useEffect(() => {
    if (!heroRef.current) return

    const ctx = gsap.context(() => {
      const baseST = {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }

      gsap.to(layer1Ref.current, { yPercent: -10, ease: 'none', scrollTrigger: baseST })
      gsap.to(layer2Ref.current, { yPercent: -20, ease: 'none', scrollTrigger: baseST })

      gsap.to(contentRef.current, {
        opacity: 0,
        yPercent: -5,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '60% top',
          scrub: true,
        },
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  // Entrance animations for title words and the preview card.
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger title words up
      gsap.from('.hero-title span', {
        opacity: 0,
        y: 60,
        rotateX: -20,
        stagger: 0.08,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.3,
      })

      // Card slides in from right
      gsap.from('.hero-card', {
        opacity: 0,
        x: 60,
        scale: 0.92,
        duration: 1,
        ease: 'power3.out',
        delay: 0.5,
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      className="hero-section relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-20"
      style={{ background: 'linear-gradient(180deg, #101312 0%, #121414 76%, #121414 100%)' }}
    >
      {/* Radial glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 55% at 50% -10%, rgba(59,130,246,0.18) 0%, transparent 62%)' }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 52% 42% at 82% 58%, rgba(139,92,246,0.09) 0%, transparent 58%)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.02), transparent 22%, transparent 78%, rgba(255,255,255,0.02))' }} />
      </div>

      <div ref={layer1Ref} className="absolute inset-0 pointer-events-none">
        <BlockchainNodes />
      </div>

      <div ref={layer2Ref} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #3B82F6, transparent)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 rounded-full opacity-8 blur-3xl"
          style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)' }} />
      </div>

      <div ref={layer3Ref} className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div ref={contentRef} className="relative z-10 w-full">
        <div className="section-container">
          <div className="grid lg:grid-cols-[1.04fr_0.96fr] gap-12 lg:gap-16 items-center min-h-[82svh] py-16 sm:py-20 lg:py-24">
            {/* Left: Text */}
            <div className="text-center lg:text-left">
              {/* Label badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-sm font-medium"
                style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)', color: '#60A5FA' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                Powered by Ethereum Sepolia
              </motion.div>

              {/* Headline */}
              <h1
                className="hero-title text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6 leading-[1.05]"
                style={{ perspective: '800px' }}
              >
                {words.map((word, i) => (
                  <span
                    key={i}
                    className={`inline-block mr-[0.25em] ${
                      i === 3 || i === 4 ? 'gradient-text' : 'text-primary'
                    }`}
                    style={{ display: 'inline-block' }}
                  >
                    {word}
                  </span>
                ))}
              </h1>

              {/* Subtext */}
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.75 }}
                className="text-lg lg:text-xl text-muted leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0 lg:max-w-[38rem] text-balance"
              >
                Issue, receive and verify academic certificates on blockchain:
                tamper-proof, instant, and completely trustless.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.9 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <motion.button
                  onClick={() => navigate('/auth')}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-primary text-base px-7 py-3.5 animate-glow-pulse"
                >
                  Get Started
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.button>

                <motion.button
                  onClick={() => navigate('/auth')}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-outline text-base px-7 py-3.5"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 1L14 4.5V11.5L8 15L2 11.5V4.5L8 1Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                    <circle cx="8" cy="8" r="2" fill="currentColor"/>
                  </svg>
                  Verify Certificate
                </motion.button>
              </motion.div>

              {/* Trust indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="grid grid-cols-3 gap-3 sm:flex sm:items-center sm:gap-6 mt-8 justify-center lg:justify-start"
              >
                {[
                  { value: '50K+', label: 'Certificates' },
                  { value: '200+', label: 'Universities' },
                  { value: '0', label: 'Fraudulent Records' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center lg:text-left">
                    <div className="text-lg font-bold gradient-text">{stat.value}</div>
                    <div className="text-xs text-muted">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: Certificate card */}
            <div className="hero-card flex items-center justify-center lg:justify-end mt-4 lg:mt-0">
              <CertPreviewCard />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-40 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #121414, transparent)' }} />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-xs text-muted tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-blue-400" />
        </motion.div>
      </motion.div>
    </section>
  )
}

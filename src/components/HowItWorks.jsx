import { useRef, useEffect, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    step: '01',
    role: 'University',
    title: 'Issue on-chain',
    description:
      "The university connects their MetaMask wallet on Sepolia testnet, fills in the student's details, uploads the PDF, and calls the smart contract's issueCertificate() function. The PDF is pinned to IPFS via Pinata.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 3L28 9.5V22.5L16 29L4 22.5V9.5L16 3Z" stroke="white" strokeWidth="1.5" fill="none"/>
        <circle cx="16" cy="16" r="4" fill="white" fillOpacity="0.9"/>
        <path d="M10 16h4M18 16h4" stroke="white" strokeWidth="1" strokeOpacity="0.5"/>
      </svg>
    ),
    color: '#3B82F6',
    details: ['MetaMask wallet connect', 'Solidity smart contract call', 'IPFS PDF upload via Pinata', 'Blockchain hash generated'],
  },
  {
    step: '02',
    role: 'Student',
    title: 'Receive credentials',
    description:
      "The student's wallet receives a notification. They can view their certificate on the CertChain dashboard — complete with the blockchain transaction hash, IPFS link to the PDF, and a shareable verification URL.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="6" y="4" width="20" height="26" rx="3" stroke="white" strokeWidth="1.5" fill="none"/>
        <path d="M10 10h12M10 14h12M10 18h8" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.7"/>
        <path d="M20 22l3 3 5-5" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: '#8B5CF6',
    details: ['Dashboard notification', 'Blockchain tx hash', 'IPFS PDF download link', 'Shareable verify URL'],
  },
  {
    step: '03',
    role: 'Employer',
    title: 'Verify instantly',
    description:
      'The employer pastes the certificate hash into CertChain. The system queries the Sepolia blockchain in real time and returns verified ✓ with full details — no emails, no delays, no trust required.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="14" cy="14" r="10" stroke="white" strokeWidth="1.5" fill="none"/>
        <path d="M22 22L28 28" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <path d="M10 14l3.5 3.5L19 10" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: '#3B82F6',
    details: ['Paste certificate hash', 'Real-time blockchain query', 'Instant verified result', 'No institution contact'],
  },
]

function StepCard({ step, active, onClick, index }) {
  return (
    <motion.button
      onClick={() => onClick(index)}
      className={`step-item w-full text-left p-5 rounded-2xl transition-all duration-400 border group ${
        active
          ? 'border-blue-500/40 shadow-glow-blue'
          : 'border-white/5 hover:border-white/10'
      }`}
      style={{
        background: active
          ? 'linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.07))'
          : 'rgba(26,29,31,0.6)',
      }}
      whileHover={{ x: active ? 0 : 4 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
          active ? 'opacity-100' : 'opacity-50 group-hover:opacity-70'
        }`}
          style={{ background: `linear-gradient(135deg, ${step.color}, #8B5CF6)` }}>
          {step.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-xs font-mono" style={{ color: active ? step.color : '#8A8F98' }}>
              STEP {step.step}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full"
              style={{ background: 'rgba(255,255,255,0.05)', color: '#8A8F98' }}>
              {step.role}
            </span>
          </div>
          <div className={`font-bold transition-colors ${active ? 'text-primary' : 'text-muted'}`}>
            {step.title}
          </div>
        </div>
        <motion.div
          animate={{ rotate: active ? 90 : 0, opacity: active ? 1 : 0.3 }}
          transition={{ duration: 0.3 }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </motion.div>
      </div>
    </motion.button>
  )
}

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0)
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const isInView = useInView(headingRef, { once: true, margin: '-100px' })

  // Desktop-only pinned scrub. Smaller screens keep natural page scrolling.
  useEffect(() => {
    if (!sectionRef.current) return

    const mm = gsap.matchMedia()

    mm.add('(min-width: 1024px)', () => {
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=160%',
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const idx = Math.min(
            Math.floor(self.progress * STEPS.length),
            STEPS.length - 1
          )
          setActiveStep(idx)
        },
      })

      return () => trigger.kill()
    })

    return () => mm.revert()
  }, [])

  // Auto-advance steps only when section is NOT pinned (small screens / fallback)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)')
    if (!mq.matches) return
    const timer = setInterval(() => {
      setActiveStep((s) => (s + 1) % STEPS.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  // Per-step entrance animation
  useEffect(() => {
    if (!sectionRef.current) return
    const items = gsap.utils.toArray('.step-item', sectionRef.current)
    if (!items.length) return

    const tweens = items.map((item, i) =>
      gsap.from(item, {
        opacity: 0,
        x: -32,
        duration: 0.6,
        ease: 'power3.out',
        delay: i * 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      })
    )

    return () => tweens.forEach((t) => { t.scrollTrigger?.kill(); t.kill() })
  }, [])

  const step = STEPS[activeStep]

  return (
    <section id="how-it-works" ref={sectionRef} className="py-24 lg:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-30"
          style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(59,130,246,0.07) 0%, transparent 65%)' }} />
      </div>

      <div className="section-container relative">
        {/* Header */}
        <div ref={headingRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label mb-4"
          >
            <span className="w-4 h-px" style={{ background: '#3B82F6' }} />
            How It Works
            <span className="w-4 h-px" style={{ background: '#3B82F6' }} />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-primary mb-5"
          >
            Three steps.{' '}
            <span className="gradient-text">Zero trust needed.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xl text-muted max-w-2xl mx-auto"
          >
            The entire lifecycle — from issuance to verification — lives on the
            blockchain. No central authority can interfere.
          </motion.p>
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start max-w-5xl mx-auto">
          {/* Left: step selectors */}
          <div className="flex flex-col gap-3">
            {STEPS.map((s, i) => (
              <StepCard
                key={s.step}
                step={s}
                active={activeStep === i}
                onClick={setActiveStep}
                index={i}
              />
            ))}

            {/* Progress dots */}
            <div className="flex items-center gap-2 pt-2 justify-center">
              {STEPS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveStep(i)}
                  className="transition-all duration-300"
                  style={{
                    width: activeStep === i ? '24px' : '8px',
                    height: '4px',
                    borderRadius: '2px',
                    background: activeStep === i ? '#3B82F6' : 'rgba(255,255,255,0.15)',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Right: detail panel */}
          <div className="lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="cert-card p-8 relative overflow-hidden"
              >
                {/* Glow */}
                <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 -translate-y-1/2 translate-x-1/2"
                  style={{ background: `radial-gradient(circle, ${step.color}, transparent)` }} />

                {/* Step badge */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ background: `linear-gradient(135deg, ${step.color}, #8B5CF6)` }}>
                    {step.icon}
                  </div>
                  <div>
                    <div className="text-xs font-mono mb-0.5" style={{ color: step.color }}>
                      STEP {step.step} — {step.role.toUpperCase()}
                    </div>
                    <div className="text-xl font-bold text-primary">{step.title}</div>
                  </div>
                </div>

                <p className="text-muted leading-relaxed mb-6">{step.description}</p>

                {/* Details */}
                <div className="space-y-3">
                  {step.details.map((d, i) => (
                    <motion.div
                      key={d}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 + 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: `${step.color}20`, border: `1px solid ${step.color}40` }}>
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                          <path d="M1.5 4l2 2 3-3" stroke={step.color} strokeWidth="1.2" strokeLinecap="round"/>
                        </svg>
                      </div>
                      <span className="text-sm text-muted">{d}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

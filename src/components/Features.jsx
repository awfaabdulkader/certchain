import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FEATURES = [
  {
    number: '01',
    title: 'Issue Certificates',
    description:
      'Universities connect MetaMask and mint tamper-proof certificates directly onto the Ethereum Sepolia testnet via our audited Solidity smart contract. Each certificate is permanently recorded — no edits, no deletions.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3L25 9V19L14 25L3 19V9L14 3Z" stroke="url(#g1)" strokeWidth="1.5" fill="none"/>
        <circle cx="14" cy="14" r="4" fill="url(#g1)"/>
        <defs>
          <linearGradient id="g1" x1="3" y1="3" x2="25" y2="25">
            <stop stopColor="#3B82F6"/>
            <stop offset="1" stopColor="#8B5CF6"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    color: '#3B82F6',
    tag: 'For Universities',
    highlights: ['Solidity Smart Contract', 'Gas-optimized minting', 'Batch issuance support'],
  },
  {
    number: '02',
    title: 'Instant Verification',
    description:
      'Employers paste a blockchain hash and get verified results in under 2.3 seconds — no emails, no phone calls, no institution contact required. Completely autonomous and trustless.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="url(#g2)" strokeWidth="1.5" fill="none"/>
        <path d="M9 14L12.5 17.5L19 10" stroke="url(#g2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <defs>
          <linearGradient id="g2" x1="4" y1="4" x2="24" y2="24">
            <stop stopColor="#3B82F6"/>
            <stop offset="1" stopColor="#8B5CF6"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    color: '#8B5CF6',
    tag: 'For Employers',
    highlights: ['2.3s average response', 'No institution contact', 'Public blockchain proof'],
  },
  {
    number: '03',
    title: 'Blockchain Immutability',
    description:
      "Once issued, a certificate's hash is stored permanently on Ethereum. No university, government, or hacker can alter or delete it. The blockchain is the source of truth.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="5" y="12" width="18" height="12" rx="3" stroke="url(#g3)" strokeWidth="1.5" fill="none"/>
        <path d="M9 12V9a5 5 0 0110 0v3" stroke="url(#g3)" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
        <circle cx="14" cy="18" r="2" fill="url(#g3)"/>
        <defs>
          <linearGradient id="g3" x1="5" y1="5" x2="23" y2="25">
            <stop stopColor="#3B82F6"/>
            <stop offset="1" stopColor="#8B5CF6"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    color: '#3B82F6',
    tag: 'Infrastructure',
    highlights: ['Ethereum consensus', 'Cryptographic proof', 'Zero downtime'],
  },
  {
    number: '04',
    title: 'IPFS Storage',
    description:
      'Original PDF certificates are pinned permanently on IPFS via Pinata. Students always have a link to download the original document, while the hash ties it immutably to the blockchain.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4L22 8V20L14 24L6 20V8L14 4Z" stroke="url(#g4)" strokeWidth="1.5" fill="none"/>
        <path d="M14 4V24M6 8l8 4 8-4M6 20l8-4 8 4" stroke="url(#g4)" strokeWidth="1" strokeOpacity="0.5"/>
        <defs>
          <linearGradient id="g4" x1="6" y1="4" x2="22" y2="24">
            <stop stopColor="#3B82F6"/>
            <stop offset="1" stopColor="#8B5CF6"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    color: '#8B5CF6',
    tag: 'Storage',
    highlights: ['IPFS via Pinata', 'Permanent links', 'PDF preservation'],
  },
]

// Static card — GSAP handles entrance, Framer Motion only for hover
function FeatureCard({ feature, index }) {
  return (
    <div
      className="feature-card cert-card p-7 lg:p-8 group relative overflow-hidden"
      style={{
        '--card-index': index,
        zIndex: 10 + index,
        position: 'sticky',
        top: `${72 + index * 20}px`,
      }}
    >
      <div className="flex flex-col lg:flex-row gap-7 lg:gap-10">
        {/* Number */}
        <div className="flex-shrink-0 text-7xl font-black leading-none select-none"
          style={{ color: `${feature.color}10`, letterSpacing: '-0.04em', lineHeight: 1 }}>
          {feature.number}
        </div>

        <div className="flex-1">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 mb-3 px-2.5 py-1 rounded-full text-xs font-medium"
                style={{ background: `${feature.color}15`, color: feature.color, border: `1px solid ${feature.color}30` }}>
                {feature.tag}
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${feature.color}15`, border: `1px solid ${feature.color}25` }}>
                  {feature.icon}
                </div>
                <h3 className="text-xl lg:text-2xl font-bold text-primary">{feature.title}</h3>
              </div>
            </div>
          </div>

          <p className="text-muted leading-relaxed mb-5 text-base">{feature.description}</p>

          <div className="flex flex-wrap gap-2">
            {feature.highlights.map((h) => (
              <span key={h} className="text-xs px-3 py-1 rounded-full font-medium"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#8A8F98' }}>
                {h}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Hover accent line */}
      <div className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-700 rounded-b-2xl"
        style={{ background: `linear-gradient(90deg, ${feature.color}, transparent)` }} />
    </div>
  )
}

export default function Features() {
  const headingRef = useRef(null)
  const cardsRef = useRef(null)
  const isInView = useInView(headingRef, { once: true, margin: '-100px' })

  useEffect(() => {
    if (!cardsRef.current) return

    const cards = cardsRef.current.querySelectorAll('.feature-card')

    // Staggered scroll-triggered entrance — gsap.from so no inline opacity needed
    const tween = gsap.from(cards, {
      opacity: 0,
      y: 60,
      duration: 0.7,
      stagger: 0.18,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: cardsRef.current,
        start: 'top 82%',
        toggleActions: 'play none none reverse',
      },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  return (
    <section id="features" className="features-section py-24 lg:py-32 relative">
      <div className="section-container">
        {/* Header */}
        <div ref={headingRef} className="text-center mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label mb-4"
          >
            <span className="w-4 h-px" style={{ background: '#3B82F6' }} />
            Features
            <span className="w-4 h-px" style={{ background: '#3B82F6' }} />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-primary mb-5"
          >
            Built for the{' '}
            <span className="gradient-text">Web3 era</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xl text-muted max-w-2xl mx-auto"
          >
            Every component of CertChain is designed to be trustless, permanent,
            and instantly verifiable — no middlemen required.
          </motion.p>
        </div>

        {/* Sticky-stack cards */}
        <div ref={cardsRef} className="relative flex flex-col gap-5 max-w-4xl mx-auto pb-32">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

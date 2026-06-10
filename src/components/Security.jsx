import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const BADGES = [
  {
    title: 'Ethereum Sepolia',
    desc: 'All certificates live on the Ethereum Sepolia testnet — a public, decentralized blockchain secured by proof-of-stake consensus.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L20 7V17L12 22L4 17V7L12 2Z" stroke="#3B82F6" strokeWidth="1.5" fill="none"/>
        <path d="M12 2V22M4 7l8 5 8-5M4 17l8-5 8 5" stroke="#3B82F6" strokeWidth="0.8" strokeOpacity="0.4"/>
        <circle cx="12" cy="12" r="2.5" fill="#3B82F6"/>
      </svg>
    ),
    color: '#3B82F6',
  },
  {
    title: 'Solidity Contract',
    desc: 'Our audited Solidity smart contract ensures immutability. Once a certificate is issued on-chain, it cannot be modified or removed.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2C8.13 2 5 5.13 5 9v3H4a1 1 0 00-1 1v8a1 1 0 001 1h16a1 1 0 001-1v-8a1 1 0 00-1-1h-1V9c0-3.87-3.13-7-7-7z" stroke="#8B5CF6" strokeWidth="1.5" fill="none"/>
        <circle cx="12" cy="16" r="1.5" fill="#8B5CF6"/>
        <path d="M12 17.5v2" stroke="#8B5CF6" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    color: '#8B5CF6',
  },
  {
    title: 'IPFS via Pinata',
    desc: 'PDF documents are permanently stored on IPFS through Pinata, ensuring original certificates are accessible forever without a central server.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 3L21 7.5V16.5L12 21L3 16.5V7.5L12 3Z" stroke="#3B82F6" strokeWidth="1.5" fill="none"/>
        <path d="M12 3V21M3 7.5L12 12L21 7.5M3 16.5L12 12L21 16.5" stroke="#3B82F6" strokeWidth="0.8" strokeOpacity="0.4"/>
      </svg>
    ),
    color: '#3B82F6',
  },
  {
    title: 'MetaMask Auth',
    desc: 'Universities authenticate using MetaMask wallet signatures — no passwords, no centralized accounts, cryptographically secure.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="8" width="18" height="13" rx="2" stroke="#f6851b" strokeWidth="1.5" fill="none"/>
        <path d="M3 11h18" stroke="#f6851b" strokeWidth="1"/>
        <path d="M7 15h4M7 18h2" stroke="#f6851b" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M8 8V6a4 4 0 018 0v2" stroke="#f6851b" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      </svg>
    ),
    color: '#f6851b',
  },
]

export default function Security() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="security" className="py-24 lg:py-32 relative">
      <div className="section-container">
        <div
          ref={ref}
          className="relative rounded-3xl p-10 lg:p-16 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(26,29,31,0.98) 0%, rgba(20,22,28,0.98) 100%)',
            border: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          {/* Background orbs */}
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-15 -translate-y-1/2 translate-x-1/4"
            style={{ background: 'radial-gradient(circle, #3B82F6, transparent)', filter: 'blur(60px)' }} />
          <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-10 translate-y-1/3 -translate-x-1/4"
            style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)', filter: 'blur(60px)' }} />

          {/* Corner glow lines */}
          <div className="absolute top-0 inset-x-0 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.4), rgba(139,92,246,0.4), transparent)' }} />

          <div className="relative">
            {/* Header */}
            <div className="max-w-2xl mx-auto text-center mb-14">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
                className="section-label mb-4"
              >
                <span className="w-4 h-px" style={{ background: '#3B82F6' }} />
                Security
                <span className="w-4 h-px" style={{ background: '#3B82F6' }} />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-4xl md:text-5xl font-black tracking-tight text-primary mb-4"
              >
                Enterprise-grade{' '}
                <span className="gradient-text">security stack</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-lg text-muted"
              >
                Four interlocking layers of cryptographic security ensure no single
                point of failure.
              </motion.p>
            </div>

            {/* Badges grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {BADGES.map((badge, i) => (
                <motion.div
                  key={badge.title}
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative p-6 rounded-2xl overflow-hidden hover:scale-[1.02] transition-transform duration-300"
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: `1px solid ${badge.color}20`,
                  }}
                >
                  {/* Hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-2xl"
                    style={{ background: `radial-gradient(ellipse at top left, ${badge.color}12 0%, transparent 70%)` }} />

                  <div className="relative">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                      style={{ background: `${badge.color}15`, border: `1px solid ${badge.color}25` }}>
                      {badge.icon}
                    </div>
                    <h3 className="font-bold text-primary mb-2">{badge.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{badge.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-6 pt-8"
              style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
            >
              {[
                { label: 'Open Source', icon: '⚡' },
                { label: 'Audited Contract', icon: '✓' },
                { label: 'Zero Custody', icon: '🔑' },
                { label: 'Decentralized', icon: '🌐' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-sm text-muted">
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

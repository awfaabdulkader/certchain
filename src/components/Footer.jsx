import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const LINKS = {
  Product: [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Security', href: '#security' },
    { label: 'Verify Certificate', href: '/auth' },
  ],
  Roles: [
    { label: 'For Universities', href: '/auth' },
    { label: 'For Students', href: '/auth' },
    { label: 'For Employers', href: '/auth' },
    { label: 'Dashboard', href: '/dashboard' },
  ],
  Technology: [
    { label: 'Ethereum Sepolia', href: '#' },
    { label: 'Solidity Smart Contract', href: '#' },
    { label: 'IPFS via Pinata', href: '#' },
    { label: 'MetaMask Integration', href: '#' },
  ],
  Resources: [
    { label: 'Documentation', href: '#' },
    { label: 'GitHub', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'Privacy Policy', href: '#' },
  ],
}

export default function Footer() {
  const navigate = useNavigate()

  const handleClick = (href) => {
    if (href.startsWith('#')) {
      const el = document.querySelector(href)
      if (el) {
        const lenis = window.__lenis
        if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.2 })
        else el.scrollIntoView({ behavior: 'smooth' })
      }
    } else if (href !== '#') {
      navigate(href)
    }
  }

  return (
    <footer className="relative"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="absolute inset-x-0 top-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.3), rgba(139,92,246,0.3), transparent)' }} />

      <div className="section-container py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 lg:gap-8 mb-14">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)' }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1L14 4.5V11.5L8 15L2 11.5V4.5L8 1Z" stroke="white" strokeWidth="1.5" fill="none"/>
                  <circle cx="8" cy="8" r="2" fill="white"/>
                </svg>
              </div>
              <span className="text-lg font-bold text-primary">
                Cert<span className="gradient-text">Chain</span>
              </span>
            </div>
            <p className="text-sm text-muted leading-relaxed mb-4 max-w-xs">
              Decentralized academic certification on Ethereum. Tamper-proof, instant, trustless.
            </p>
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full w-fit"
              style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-medium" style={{ color: '#4ade80' }}>Sepolia Testnet Live</span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([group, links]) => (
            <div key={group}>
              <div className="text-xs font-semibold text-primary tracking-widest uppercase mb-4">{group}</div>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => handleClick(link.href)}
                      className="text-sm text-muted hover:text-primary transition-colors duration-200 text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="text-sm text-muted">
            © 2026 CertChain. Built on Ethereum.
          </div>
          <div className="flex items-center gap-6 text-sm text-muted">
            <span>Powered by</span>
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 rounded-full text-xs"
                style={{ background: 'rgba(59,130,246,0.1)', color: '#60A5FA', border: '1px solid rgba(59,130,246,0.2)' }}>
                Ethereum
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs"
                style={{ background: 'rgba(139,92,246,0.1)', color: '#A78BFA', border: '1px solid rgba(139,92,246,0.2)' }}>
                IPFS
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs"
                style={{ background: 'rgba(246,133,27,0.1)', color: '#f6851b', border: '1px solid rgba(246,133,27,0.2)' }}>
                MetaMask
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

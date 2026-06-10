import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate, Link } from 'react-router-dom'
import { connectWallet, getWalletRole } from '../utils/blockchain'

const ROLES = [
  { value: 'university', label: 'University', icon: '🏛️', desc: 'Issue blockchain certificates' },
  { value: 'student', label: 'Student', icon: '🎓', desc: 'Receive & share certificates' },
  { value: 'employer', label: 'Employer', icon: '💼', desc: 'Verify candidate credentials' },
]

export default function AuthPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleConnect = async () => {
    if (!window.ethereum) {
      setError('MetaMask not detected. Please install the MetaMask extension.')
      return
    }
    setLoading(true)
    setError('')
    try {
      // Clear session only — preserve cert data (certs_0x…, issued_0x…)
      localStorage.removeItem('wallet')
      localStorage.removeItem('role')
      const address = await connectWallet()
      const role = await getWalletRole(address)
      localStorage.setItem('wallet', address)
      localStorage.setItem('role', role)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Failed to connect wallet. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: '#121414' }}>

      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #3B82F6, transparent)', filter: 'blur(80px)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-8"
          style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)', filter: 'blur(80px)' }} />
        <div className="absolute inset-0 opacity-[0.025]">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="authGrid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#authGrid)" />
          </svg>
        </div>
      </div>

      {/* Back link */}
      <Link to="/"
        className="absolute top-6 left-6 flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors duration-200 group">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:-translate-x-0.5 transition-transform">
          <path d="M10 4L6 8L10 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        Back to home
      </Link>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md mx-4 rounded-3xl overflow-hidden"
        style={{
          background: 'rgba(26,29,31,0.9)',
          backdropFilter: 'blur(30px)',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 40px 80px rgba(0,0,0,0.5)',
        }}
      >
        {/* Top gradient line */}
        <div className="absolute top-0 inset-x-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.6), rgba(139,92,246,0.6), transparent)' }} />

        <div className="p-8">
          {/* Logo */}
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)' }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 1L14 4.5V11.5L8 15L2 11.5V4.5L8 1Z" stroke="white" strokeWidth="1.5" fill="none"/>
                <circle cx="8" cy="8" r="2" fill="white"/>
              </svg>
            </div>
            <span className="font-bold text-primary">Cert<span className="gradient-text">Chain</span></span>
          </div>

          <h1 className="text-2xl font-bold text-primary mb-1">Connect Your Wallet</h1>
          <p className="text-sm mb-8" style={{ color: '#8A8F98' }}>
            Your role is automatically detected from the blockchain.
            No passwords required.
          </p>

          {/* Role pills — informational only */}
          <div className="grid grid-cols-3 gap-2 mb-8">
            {ROLES.map((role) => (
              <div key={role.value} className="p-3 rounded-xl text-center"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="text-xl mb-1">{role.icon}</div>
                <div className="text-xs font-semibold text-primary">{role.label}</div>
                <div className="text-xs leading-tight mt-0.5" style={{ color: '#6B7280' }}>{role.desc}</div>
              </div>
            ))}
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="p-3 rounded-xl text-sm mb-4"
              style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#fca5a5' }}
            >
              {error}
              {error.includes('install') && (
                <a
                  href="https://metamask.io/download/"
                  target="_blank"
                  rel="noreferrer"
                  className="block mt-1.5 font-medium hover:underline"
                  style={{ color: '#60A5FA' }}
                >
                  → Install MetaMask
                </a>
              )}
            </motion.div>
          )}

          {/* MetaMask connect button */}
          <motion.button
            onClick={handleConnect}
            disabled={loading}
            whileHover={!loading ? { scale: 1.02 } : {}}
            whileTap={!loading ? { scale: 0.98 } : {}}
            className="w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-3"
            style={{
              background: loading ? 'rgba(246,133,27,0.04)' : 'rgba(246,133,27,0.1)',
              border: '1px solid rgba(246,133,27,0.35)',
              color: loading ? '#8A8F98' : '#f6851b',
              boxShadow: loading ? 'none' : '0 0 24px rgba(246,133,27,0.12)',
            }}
          >
            {loading ? (
              <>
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-20" cx="12" cy="12" r="10" stroke="#f6851b" strokeWidth="4"/>
                  <path fill="#f6851b" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                Connecting…
              </>
            ) : (
              <>
                {/* MetaMask fox SVG */}
                <svg width="22" height="22" viewBox="0 0 318.6 318.6" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#e2761b" d="M274.1 35.5l-99.5 73.9L193 65.8z"/>
                  <path fill="#e4761b" d="M44.4 35.5l98.7 74.6-17.5-44.3zm193.9 171.3l-26.5 40.6 56.7 15.6 16.3-55.3zm-204.4.9L50.1 263l56.7-15.6-26.5-40.6z"/>
                  <path fill="#e4761b" d="M103.6 138.2l-15.8 23.9 56.3 2.5-2-60.5zm111.3 0l-39-34.8-1.3 61.2 56.2-2.5zM106.8 247.4l33.8-16.5-29.2-22.8zm71.1-16.5l33.9 16.5-4.7-39.3z"/>
                  <path fill="#d7c1b3" d="M211.8 247.4l-33.9-16.5 2.7 22.1-.3 9.3zm-105 0l31.5 14.9-.2-9.3 2.5-22.1z"/>
                  <path fill="#233447" d="M138.8 193.5l-28.2-8.3 19.9-9.1zm40.9 0l8.3-17.4 20 9.1z"/>
                  <path fill="#cd6116" d="M106.8 247.4l4.8-40.6-31.3.9zM207 206.8l4.8 40.6 26.5-39.7zm23.8-44.7l-56.2 2.5 5.2 28.9 8.3-17.4 20 9.1zm-120.2 23.1l20-9.1 8.2 17.4 5.3-28.9-56.3-2.5z"/>
                  <path fill="#e4751f" d="M87.8 162.1l23.6 46-.8-22.9zm120.3 23.1l-1 22.9 23.7-46zm-64-20.6l-5.3 28.9 6.6 34.1 1.5-44.9zm30.5 0l-2.7 18 1.2 45 6.7-34.1z"/>
                  <path fill="#f6851b" d="M179.8 193.5l-6.7 34.1 4.8 3.3 29.2-22.8 1-22.9zm-69 14.7l29.2 22.8 4.7-3.3-6.6-34.1-28.3 8.3z"/>
                  <path fill="#c0ad9e" d="M180.3 262.3l.3-9.3-2.5-2.2h-37.7l-2.3 2.2.2 9.3-31.5-14.9 11 9 22.3 15.5h38.3l22.4-15.5 11-9z"/>
                  <path fill="#161616" d="M178 230.9l-4.8-3.3h-27.7l-4.7 3.3-2.5 22.1 2.3-2.2h37.7l2.5 2.2z"/>
                  <path fill="#763d16" d="M278.3 114.2l8.5-40.8-12.7-37.9-96.2 71.4 37 31.3 52.3 15.3 11.6-13.5-5-3.6 8-7.3-6.2-4.8 8-6.1zM31.8 73.4l8.5 40.8-5.4 4 8 6.1-6.1 4.8 8 7.3-5 3.6 11.5 13.5 52.3-15.3 37-31.3-96.2-71.4z"/>
                  <path fill="#f6851b" d="M267.2 153.5l-52.3-15.3 15.9 23.9-23.7 46 31.2-.4h46.5zm-163.6-15.3l-52.3 15.3-17.4 54.2h46.4l31.1.4-23.6-46zm71 26.4l3.3-57.7 15.2-41.1h-67.5l15 41.1 3.5 57.7 1.2 18.2.1 44.8h27.7l.2-44.8z"/>
                </svg>
                Connect MetaMask Wallet
              </>
            )}
          </motion.button>

          <p className="text-center text-xs mt-5" style={{ color: '#6B7280' }}>
            Your wallet address determines your role on the CertChain network.
          </p>
        </div>
      </motion.div>
    </div>
  )
}

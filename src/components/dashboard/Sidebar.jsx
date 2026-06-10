import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'

const NAV_ITEMS = {
  university: [
    { icon: '📋', label: 'Issue Certificate', id: 'issue' },
    { icon: '📜', label: 'Issued Records', id: 'records' },
    { icon: '📊', label: 'Analytics', id: 'analytics' },
  ],
  student: [
    { icon: '🎓', label: 'My Certificates', id: 'certs' },
    { icon: '🔗', label: 'Share Link', id: 'share' },
    { icon: '📁', label: 'Download', id: 'download' },
  ],
  employer: [
    { icon: '🔍', label: 'Verify Certificate', id: 'verify' },
    { icon: '📋', label: 'Verification History', id: 'history' },
  ],
}

const ROLE_META = {
  university: { label: 'University', icon: '🏛️', color: '#3B82F6' },
  student: { label: 'Student', icon: '🎓', color: '#8B5CF6' },
  employer: { label: 'Employer', icon: '💼', color: '#22c55e' },
}

export default function Sidebar({ role, activeTab, setActiveTab, mobile, onClose }) {
  const navigate = useNavigate()
  const items = NAV_ITEMS[role] || NAV_ITEMS.student
  const meta = ROLE_META[role] || ROLE_META.student

  const handleLogout = () => {
    // Clear session only — preserve cert data (certs_0x…, issued_0x…)
    localStorage.removeItem('wallet')
    localStorage.removeItem('role')
    navigate('/auth')
  }

  return (
    <div className="flex flex-col h-full" style={{ background: '#1A1D1F' }}>
      {/* Logo */}
      <div className="p-5 flex items-center justify-between"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <Link to="/" className="flex items-center gap-2.5 group" onClick={onClose}>
          <div className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)' }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M8 1L14 4.5V11.5L8 15L2 11.5V4.5L8 1Z" stroke="white" strokeWidth="1.5" fill="none"/>
              <circle cx="8" cy="8" r="2" fill="white"/>
            </svg>
          </div>
          <span className="font-bold text-sm text-primary">Cert<span className="gradient-text">Chain</span></span>
        </Link>
        {mobile && (
          <button onClick={onClose} className="p-1 text-muted hover:text-primary">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        )}
      </div>

      {/* Role badge */}
      <div className="p-4">
        <div className="flex items-center gap-3 p-3 rounded-xl"
          style={{ background: `${meta.color}10`, border: `1px solid ${meta.color}25` }}>
          <span className="text-2xl">{meta.icon}</span>
          <div>
            <div className="text-xs text-muted">Signed in as</div>
            <div className="font-semibold text-sm text-primary">{meta.label}</div>
          </div>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 pb-4 space-y-1">
        <div className="text-xs font-semibold text-muted uppercase tracking-wider px-3 py-2 mt-2">
          Navigation
        </div>
        {items.map((item, i) => (
          <motion.button
            key={item.id}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            onClick={() => { setActiveTab(item.id); if (onClose) onClose() }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
              activeTab === item.id
                ? 'text-primary'
                : 'text-muted hover:text-primary hover:bg-white/4'
            }`}
            style={activeTab === item.id ? {
              background: `${meta.color}15`,
              border: `1px solid ${meta.color}25`,
            } : {}}
          >
            <span className="text-base">{item.icon}</span>
            {item.label}
            {activeTab === item.id && (
              <motion.div
                layoutId="activeIndicator"
                className="ml-auto w-1.5 h-1.5 rounded-full"
                style={{ background: meta.color }}
              />
            )}
          </motion.button>
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-4 space-y-2" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-muted hover:text-red-400 hover:bg-red-400/8 transition-all duration-200"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M6 2H3a1 1 0 00-1 1v10a1 1 0 001 1h3M10 4l4 4-4 4M14 8H6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Sign Out
        </button>
      </div>
    </div>
  )
}

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Sidebar from '../components/dashboard/Sidebar'
import WalletBar from '../components/dashboard/WalletBar'
import UniversityView from '../components/dashboard/UniversityView'
import StudentView from '../components/dashboard/StudentView'
import EmployerView from '../components/dashboard/EmployerView'

const DEFAULT_TAB = {
  university: 'issue',
  student: 'certs',
  employer: 'verify',
}

const PAGE_TITLES = {
  issue: 'Issue Certificate',
  records: 'Issued Records',
  analytics: 'Analytics',
  certs: 'My Certificates',
  share: 'Share Link',
  download: 'Download',
  verify: 'Verify Certificate',
  history: 'Verification History',
}

const ROLE_META = {
  university: { label: 'University Dashboard', icon: '🏛️', color: '#3B82F6' },
  student: { label: 'Student Dashboard', icon: '🎓', color: '#8B5CF6' },
  employer: { label: 'Employer Dashboard', icon: '💼', color: '#22c55e' },
}

export default function DashboardPage() {
  const navigate = useNavigate()
  const [role, setRole] = useState(null)
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('certs')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Stop Lenis smooth-scroll so native overflow-y-auto works inside the dashboard
  useEffect(() => {
    const lenis = window.__lenis
    if (lenis) lenis.stop()
    document.body.style.overflow = 'hidden'
    return () => {
      if (lenis) lenis.start()
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    const savedWallet = localStorage.getItem('wallet')
    const savedRole = localStorage.getItem('role')

    // Redirect to auth if no wallet connected
    if (!savedWallet || !savedRole) {
      navigate('/auth', { replace: true })
      return
    }

    setRole(savedRole)
    setUser({ name: `${savedWallet.slice(0, 6)}…${savedWallet.slice(-4)}`, wallet: savedWallet, role: savedRole })
    setActiveTab(DEFAULT_TAB[savedRole] || 'certs')
  }, [navigate])

  if (!role || !user) return null // redirect in progress

  const meta = ROLE_META[role] || ROLE_META.student

  const VIEW_MAP = {
    issue: <UniversityView />,
    records: <UniversityView />,
    analytics: <UniversityView />,
    certs: <StudentView />,
    share: <StudentView />,
    download: <StudentView />,
    verify: <EmployerView />,
    history: <EmployerView />,
  }

  return (
    <div
      className="flex"
      style={{ height: '100vh', overflow: 'hidden', background: '#121414' }}
    >
      {/* Desktop sidebar */}
      <div
        className="hidden lg:flex w-64 flex-shrink-0 flex-col"
        style={{ borderRight: '1px solid rgba(255,255,255,0.06)', height: '100vh', overflowY: 'auto' }}
      >
        <Sidebar role={role} activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      {/* Mobile sidebar drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-64 z-50"
              style={{ borderRight: '1px solid rgba(255,255,255,0.08)' }}
            >
              <Sidebar
                role={role} activeTab={activeTab}
                setActiveTab={setActiveTab} mobile
                onClose={() => setSidebarOpen(false)}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main area */}
      <div className="flex-1 flex flex-col" style={{ height: '100vh', overflow: 'hidden' }}>
        {/* Top bar */}
        <div
          className="flex items-center justify-between px-6 py-4 flex-shrink-0"
          style={{
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            background: 'rgba(18,20,20,0.9)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-muted hover:text-primary hover:bg-white/5"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M3 5h12M3 9h12M3 13h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
            <div>
              <h1 className="font-bold text-primary">{PAGE_TITLES[activeTab]}</h1>
              <div className="text-xs text-muted hidden sm:block">
                <span style={{ color: meta.color }}>{meta.icon}</span>
                {' '}{meta.label} · {user.name || user.email}
              </div>
            </div>
          </div>

          <WalletBar />
        </div>

        {/* Scrollable content — native scroll, Lenis is stopped */}
        <div
          style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}
        >
          <div className="p-6" style={{ maxWidth: '1100px' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                {VIEW_MAP[activeTab] || <UniversityView />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

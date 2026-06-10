import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { downloadCertificate } from '../../utils/pdfGenerator'
import { getIPFSUrl } from '../../utils/ipfs'

const COLORS = ['#3B82F6', '#8B5CF6', '#22c55e', '#f59e0b', '#ec4899']

function CertCard({ cert, index }) {
  const [copied, setCopied] = useState(false)
  const [downloading, setDownloading] = useState(false)

  const color = cert.color || COLORS[index % COLORS.length]

  const copyHash = () => {
    navigator.clipboard.writeText(cert.hash).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    if (cert.isRevoked) return
    setDownloading(true)
    downloadCertificate({
      studentName: cert.studentName || (localStorage.getItem('wallet') || ''),
      degree: cert.degree,
      institution: cert.institution,
      date: cert.date,
      certHash: cert.hash,
      txHash: cert.txHash,
      ipfsHash: cert.ipfs,
    })
    setTimeout(() => setDownloading(false), 1500)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="cert-card p-6 relative overflow-hidden group"
      style={cert.isRevoked ? { opacity: 0.7 } : {}}
    >
      {/* Top glow */}
      <div className="absolute top-0 inset-x-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${color}50, transparent)` }} />

      {/* Bg glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{ background: `radial-gradient(ellipse at top left, ${color}08 0%, transparent 60%)` }} />

      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-sm"
              style={{ background: `linear-gradient(135deg, ${color}, #8B5CF6)` }}>
              🎓
            </div>
            <div>
              <div className="font-bold text-primary">{cert.degree}</div>
              <div className="text-muted text-sm">{cert.institution}</div>
            </div>
          </div>

          {/* Status badge */}
          {cert.isRevoked ? (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium text-red-400"
              style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
              Revoked
            </div>
          ) : (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium text-green-400"
              style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.25)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
              Verified
            </div>
          )}
        </div>

        {/* Revoked warning */}
        {cert.isRevoked && (
          <div className="flex items-start gap-2.5 p-3 rounded-xl mb-4 text-sm"
            style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#fca5a5' }}>
            <span className="mt-0.5">⚠️</span>
            <span>This certificate has been revoked by the issuing institution and is no longer valid.</span>
          </div>
        )}

        {/* Details */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
          <div className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="text-muted text-xs mb-1">Issue Date</div>
            <div className="text-primary text-sm font-medium">{cert.date}</div>
          </div>
          <div className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="text-muted text-xs mb-1">Status</div>
            <div className="text-sm font-medium" style={{ color: cert.isRevoked ? '#f87171' : '#22c55e' }}>
              {cert.isRevoked ? 'Revoked' : 'Valid'}
            </div>
          </div>
          <div className="rounded-xl p-3 col-span-2 sm:col-span-1"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="text-muted text-xs mb-1">Network</div>
            <div className="text-primary text-sm font-medium">Ethereum Sepolia</div>
          </div>
        </div>

        {/* Hash */}
        <div className="rounded-xl p-3.5 mb-4 flex items-center justify-between gap-3"
          style={{ background: `${color}08`, border: `1px solid ${color}20` }}>
          <div className="min-w-0">
            <div className="text-xs text-muted mb-1">Blockchain Hash</div>
            <div className="font-mono text-xs truncate" style={{ color: color === '#3B82F6' ? '#60A5FA' : '#A78BFA' }}>
              {cert.hash}
            </div>
          </div>
          <button
            onClick={copyHash}
            className="flex-shrink-0 p-2 rounded-lg transition-all duration-200 hover:bg-white/8"
            title="Copy hash"
          >
            {copied ? (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7l4 4 6-6" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="1" y="4" width="8" height="9" rx="1.5" stroke="#8A8F98" strokeWidth="1.2" fill="none"/>
                <path d="M4 4V2.5A1.5 1.5 0 015.5 1H12a1.5 1.5 0 011.5 1.5V9A1.5 1.5 0 0112 10.5H11" stroke="#8A8F98" strokeWidth="1.2" fill="none"/>
              </svg>
            )}
          </button>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-2">
          <motion.button
            onClick={handleDownload}
            disabled={downloading || cert.isRevoked}
            whileHover={!cert.isRevoked ? { scale: 1.02 } : {}}
            whileTap={!cert.isRevoked ? { scale: 0.98 } : {}}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white"
            style={{
              background: cert.isRevoked ? 'rgba(255,255,255,0.08)' : color,
              boxShadow: cert.isRevoked ? 'none' : `0 0 16px ${color}40`,
              opacity: downloading ? 0.7 : 1,
              cursor: cert.isRevoked ? 'not-allowed' : 'pointer',
            }}
            title={cert.isRevoked ? 'Certificate revoked — cannot download' : 'Download certificate PDF with embedded blockchain hash'}
          >
            {downloading
              ? <svg className="animate-spin w-3.5 h-3.5" viewBox="0 0 24 24" fill="none"><circle className="opacity-20" cx="12" cy="12" r="10" stroke="white" strokeWidth="4"/><path fill="white" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
              : <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1v8M4 6l3 3 3-3M2 11v1a1 1 0 001 1h8a1 1 0 001-1v-1" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
            }
            {downloading ? 'Generating…' : 'Download Certificate PDF'}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => cert.ipfs && window.open(getIPFSUrl(cert.ipfs), '_blank')}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold btn-outline"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7s2-4 5-4 5 4 5 4-2 4-5 4-5-4-5-4z" stroke="currentColor" strokeWidth="1.2" fill="none"/>
              <circle cx="7" cy="7" r="1.5" stroke="currentColor" strokeWidth="1.2" fill="none"/>
            </svg>
            View on IPFS
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              const shareText = `CertChain Certificate\nDegree: ${cert.degree}\nInstitution: ${cert.institution}\nHash: ${cert.hash}`
              navigator.clipboard.writeText(shareText).catch(() => {})
            }}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold btn-outline"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M9 2H12a1 1 0 011 1v9a1 1 0 01-1 1H2a1 1 0 01-1-1V3a1 1 0 011-1h3M5 1h4v3H5V1z" stroke="currentColor" strokeWidth="1.2" fill="none"/>
            </svg>
            Share
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export default function StudentView() {
  const [certs, setCertificates] = useState([])

  useEffect(() => {
    const wallet = localStorage.getItem('wallet')
    if (!wallet) return

    const key = `certs_${wallet.toLowerCase()}`
    const stored = JSON.parse(localStorage.getItem(key) || '[]')
    setCertificates(stored)
  }, [])

  const verified = certs.filter(c => !c.isRevoked).length
  const revoked = certs.filter(c => c.isRevoked).length

  return (
    <div className="space-y-6">
      {/* Header stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="cert-card p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
            style={{ background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.25)' }}>
            🎓
          </div>
          <div>
            <div className="text-2xl font-bold" style={{ color: '#8B5CF6' }}>{certs.length}</div>
            <div className="text-xs text-muted">Certificates</div>
          </div>
        </div>
        <div className="cert-card p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
            style={{ background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.25)' }}>
            ✓
          </div>
          <div>
            <div className="text-2xl font-bold" style={{ color: '#22c55e' }}>{verified}</div>
            <div className="text-xs text-muted">Verified</div>
          </div>
        </div>
        {revoked > 0 && (
          <div className="cert-card p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
              style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.25)' }}>
              ✗
            </div>
            <div>
              <div className="text-2xl font-bold" style={{ color: '#ef4444' }}>{revoked}</div>
              <div className="text-xs text-muted">Revoked</div>
            </div>
          </div>
        )}
      </div>

      <div>
        <h2 className="text-lg font-bold text-primary mb-4">My Certificates</h2>

        {certs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="cert-card p-12 text-center"
          >
            <div className="text-5xl mb-4">🎓</div>
            <div className="text-primary font-semibold text-lg mb-2">No certificates yet</div>
            <div className="text-muted text-sm max-w-xs mx-auto">
              Your blockchain-verified certificates will appear here once your institution issues them to your wallet address.
            </div>
            <div className="mt-4 font-mono text-xs px-3 py-2 rounded-lg inline-block"
              style={{ background: 'rgba(255,255,255,0.04)', color: '#8A8F98', border: '1px solid rgba(255,255,255,0.07)' }}>
              {(localStorage.getItem('wallet') || '') ? `${(localStorage.getItem('wallet') || '').slice(0, 10)}…${(localStorage.getItem('wallet') || '').slice(-6)}` : 'No wallet connected'}
            </div>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {certs.map((cert, i) => (
              <CertCard key={cert.id || i} cert={cert} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

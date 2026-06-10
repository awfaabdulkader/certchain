import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { issueCertificate, generateCertHash, revokeCert } from '../../utils/blockchain'
import { downloadCertificate, generateCertificatePDF } from '../../utils/pdfGenerator'
import { uploadPDFtoPinata, getIPFSUrl } from '../../utils/ipfs'

const INSTITUTION = 'CertChain University'

const getWallet = () => localStorage.getItem('wallet') || ''

function CopyButton({ text, label = '' }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(text).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button
      onClick={copy}
      title={copied ? 'Copied!' : `Copy ${label}`}
      className="flex-shrink-0 p-1 rounded transition-colors hover:bg-white/8"
    >
      {copied
        ? <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1.5 6l3 3 6-5" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round"/></svg>
        : <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><rect x="1" y="3.5" width="7" height="7.5" rx="1.2" stroke="#8A8F98" strokeWidth="1" fill="none"/><path d="M3.5 3.5V2A1.2 1.2 0 014.7.8h5.3A1.2 1.2 0 0111.2 2V8a1.2 1.2 0 01-1.2 1.2H8.5" stroke="#8A8F98" strokeWidth="1" fill="none"/></svg>
      }
    </button>
  )
}

function HashCell({ value, color = '#60A5FA' }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="flex items-center gap-1 min-w-0">
      <span
        className="font-mono text-xs cursor-pointer hover:opacity-80 transition-opacity"
        style={{ color }}
        title={value}
        onClick={() => setExpanded(e => !e)}
      >
        {expanded ? value : `${value.slice(0, 10)}…${value.slice(-6)}`}
      </span>
      <CopyButton text={value} label="hash" />
    </div>
  )
}

function IssueCertForm({ onSuccess }) {
  const wallet = getWallet()
  const [form, setForm] = useState({
    studentName: '',
    studentAddress: '',
    degree: '',
    institution: INSTITUTION,
    date: new Date().toISOString().split('T')[0],
    file: null,
  })
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(0)

  const update = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStep(1)
    try {
      // Step 1 — pin PDF to IPFS via Pinata (falls back to mock hash if JWT missing)
      let ipfs
      try {
        const doc = generateCertificatePDF({
          studentName: form.studentName,
          degree: form.degree,
          institution: form.institution,
          date: form.date,
          certHash: 'pending',
          txHash: 'pending',
          ipfsHash: '',
        })
        // jsPDF instance → Blob for multipart upload
        const pdfBlob = doc.output('blob')
        const fileName = `${form.studentName.replace(/\s+/g, '_')}_cert.pdf`
        ipfs = await uploadPDFtoPinata(pdfBlob, fileName)
      } catch (ipfsErr) {
        console.warn('IPFS upload failed, using mock hash:', ipfsErr.message)
        ipfs = 'Qm' + Math.random().toString(36).slice(2, 46)
      }

      setStep(2)
      let certHash, txHash
      try {
        const result = await issueCertificate({
          studentName: form.studentName,
          studentAddress: form.studentAddress.trim() || '',
          degree: form.degree,
          institution: form.institution,
          ipfsHash: ipfs,
          date: form.date,
        })
        certHash = result.certHash
        txHash = result.txHash
      } catch (contractErr) {
        // Wallet not connected or contract call failed — generate hash locally for demo
        console.warn('Contract call failed, using local hash:', contractErr.message)
        certHash = generateCertHash(form.studentName, form.degree, form.institution, form.date)
        txHash = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')

        // Save locally since issueCertificate didn't run
        const issuedKey = `issued_${wallet.toLowerCase()}`
        const existing = JSON.parse(localStorage.getItem(issuedKey) || '[]')
        const record = {
          id: Date.now(),
          student: form.studentName,
          studentAddress: form.studentAddress.trim(),
          degree: form.degree,
          institution: form.institution,
          date: form.date,
          certHash,
          txHash,
          ipfs,
          status: 'verified',
          isRevoked: false,
        }
        existing.unshift(record)
        localStorage.setItem(issuedKey, JSON.stringify(existing))

        // Also save to student certs by address or name
        const certsKey = form.studentAddress.trim()
          ? `certs_${form.studentAddress.trim().toLowerCase()}`
          : `certs_${form.studentName.toLowerCase().replace(/\s+/g, '_')}`
        const studentCerts = JSON.parse(localStorage.getItem(certsKey) || '[]')
        studentCerts.unshift({
          id: record.id,
          degree: form.degree,
          institution: form.institution,
          date: form.date,
          hash: certHash,
          txHash,
          ipfs,
          status: 'verified',
          isRevoked: false,
          color: '#3B82F6',
        })
        localStorage.setItem(certsKey, JSON.stringify(studentCerts))
      }

      setStep(3)
      await new Promise(r => setTimeout(r, 700))

      const newRecord = {
        id: Date.now(),
        student: form.studentName,
        studentAddress: form.studentAddress.trim(),
        degree: form.degree,
        institution: form.institution,
        date: form.date,
        certHash,
        txHash,
        ipfs,
        status: 'verified',
        isRevoked: false,
      }
      onSuccess(newRecord)
      setForm(f => ({ ...f, studentName: '', studentAddress: '', degree: '', file: null }))
    } catch (err) {
      console.error('Issue failed:', err)
    } finally {
      setLoading(false)
      setStep(0)
    }
  }

  const STEPS = ['Pinning PDF to IPFS via Pinata…', 'Writing to Sepolia blockchain…', 'Confirming transaction…']

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className="cert-card p-7 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px"
        style={{ background: 'linear-gradient(90deg,transparent,rgba(59,130,246,0.4),transparent)' }} />
      <h2 className="text-xl font-bold text-primary mb-1">Issue New Certificate</h2>
      <p className="text-muted text-sm mb-6">Mint a tamper-proof certificate on Ethereum Sepolia. A downloadable PDF (with embedded hash) is generated automatically.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-muted mb-1.5">Student Full Name</label>
            <input className="input-field" placeholder="e.g. Alexandra Johnson" value={form.studentName} onChange={update('studentName')} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-muted mb-1.5">Degree / Program</label>
            <input className="input-field" placeholder="e.g. B.Sc Computer Science" value={form.degree} onChange={update('degree')} required />
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-muted mb-1.5">Institution Name</label>
            <input className="input-field" value={form.institution} onChange={update('institution')} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-muted mb-1.5">Issue Date</label>
            <input type="date" className="input-field" value={form.date} onChange={update('date')} required />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-muted mb-1.5">
            Student Wallet Address <span className="text-xs">(optional — for student to view their cert)</span>
          </label>
          <input
            className="input-field font-mono text-sm"
            placeholder="0x..."
            value={form.studentAddress}
            onChange={update('studentAddress')}
          />
        </div>

        {/* Original transcript upload */}
        <div>
          <label className="block text-sm font-medium text-muted mb-1.5">
            Original Document <span className="text-xs">(optional — uploaded to IPFS)</span>
          </label>
          <label className="flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all hover:border-blue-500/30"
            style={{ background: 'rgba(255,255,255,0.02)', border: '2px dashed rgba(255,255,255,0.09)' }}>
            <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(59,130,246,0.1)' }}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 2v9M6 5l3-3 3 3M3 14v1a1 1 0 001 1h10a1 1 0 001-1v-1" stroke="#3B82F6" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              {form.file
                ? <span className="text-sm text-primary font-medium">{form.file.name}</span>
                : <><span className="text-sm text-primary">Click to upload PDF / image</span><br/><span className="text-xs text-muted">Stored on IPFS via Pinata — max 10 MB</span></>
              }
            </div>
            <input type="file" accept=".pdf,image/*" className="hidden" onChange={e => setForm(f => ({ ...f, file: e.target.files[0] }))} />
          </label>
        </div>

        {/* Blockchain loading overlay */}
        <AnimatePresence>
          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl z-10"
              style={{ background: 'rgba(18,20,20,0.93)', backdropFilter: 'blur(10px)' }}>
              <div className="flex flex-col items-center gap-5">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{ background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)' }}>
                  <svg className="animate-spin w-8 h-8" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-20" cx="12" cy="12" r="10" stroke="#3B82F6" strokeWidth="3"/>
                    <path className="opacity-80" fill="#3B82F6" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-primary mb-1">Issuing Certificate</div>
                  <div className="text-muted text-sm">{STEPS[step - 1]}</div>
                </div>
                <div className="flex gap-2">
                  {STEPS.map((_, i) => (
                    <div key={i} className="h-1 rounded-full transition-all duration-500"
                      style={{ width: i < step ? '28px' : '8px', background: i < step ? '#3B82F6' : 'rgba(255,255,255,0.15)' }} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button type="submit" disabled={loading}
          whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
          className="w-full py-3.5 rounded-xl font-semibold text-white"
          style={{ background: '#3B82F6', boxShadow: '0 0 20px rgba(59,130,246,0.3)' }}>
          Issue Certificate on Blockchain
        </motion.button>
      </form>
    </motion.div>
  )
}

function IssuedRow({ r, index, onRevoke }) {
  const [downloading, setDownloading] = useState(false)
  const [revoking, setRevoking] = useState(false)

  const handleDownload = async () => {
    setDownloading(true)
    try {
      downloadCertificate({
        studentName: r.student,
        degree: r.degree,
        institution: r.institution || INSTITUTION,
        date: r.date,
        certHash: r.certHash,
        txHash: r.txHash,
        ipfsHash: r.ipfs,
      })
    } finally {
      setTimeout(() => setDownloading(false), 1000)
    }
  }

  const handleRevoke = async () => {
    if (!window.confirm(`Revoke certificate for ${r.student}? This cannot be undone.`)) return
    setRevoking(true)
    try {
      await revokeCert(r.certHash)
    } catch (err) {
      console.warn('On-chain revoke failed, revoking locally:', err.message)
    }
    onRevoke(r.certHash)
    setRevoking(false)
  }

  return (
    <motion.tr
      initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group hover:bg-white/[0.02] transition-colors"
      style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
    >
      <td className="px-4 py-3 font-medium text-primary whitespace-nowrap text-sm">{r.student}</td>
      <td className="px-4 py-3 text-muted text-sm whitespace-nowrap max-w-[180px] truncate">{r.degree}</td>
      <td className="px-4 py-3 text-muted text-sm whitespace-nowrap">{r.date}</td>
      <td className="px-4 py-3 min-w-[160px]">
        <HashCell value={r.certHash} color="#60A5FA" />
      </td>
      <td className="px-4 py-3 min-w-[160px]">
        <HashCell value={r.txHash} color="#A78BFA" />
      </td>
      <td className="px-4 py-3 min-w-[140px]">
        <div className="flex items-center gap-1">
          <a href={getIPFSUrl(r.ipfs)} target="_blank" rel="noreferrer"
            className="font-mono text-xs hover:underline" style={{ color: '#8B5CF6' }}
            title={r.ipfs}>
            {r.ipfs.slice(0, 8)}…{r.ipfs.slice(-4)}
          </a>
          <CopyButton text={r.ipfs} label="IPFS" />
        </div>
      </td>
      <td className="px-4 py-3 whitespace-nowrap">
        {r.isRevoked ? (
          <span className="text-xs px-2.5 py-1 rounded-full font-medium text-red-400 bg-red-400/10 border border-red-400/20">
            ✗ Revoked
          </span>
        ) : (
          <span className="text-xs px-2.5 py-1 rounded-full font-medium text-green-400 bg-green-400/10 border border-green-400/20">
            ✓ Verified
          </span>
        )}
      </td>
      <td className="px-4 py-3 whitespace-nowrap">
        <div className="flex items-center gap-2">
          <motion.button onClick={handleDownload} disabled={downloading || r.isRevoked}
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
            style={{
              background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.25)',
              color: (downloading || r.isRevoked) ? '#8A8F98' : '#60A5FA',
              opacity: r.isRevoked ? 0.5 : 1,
            }}
            title="Download certificate PDF">
            {downloading
              ? <svg className="animate-spin w-3 h-3" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
              : <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M6 1v7M3.5 5.5 6 8l2.5-2.5M1.5 10.5h9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            }
            PDF
          </motion.button>

          {!r.isRevoked && (
            <motion.button onClick={handleRevoke} disabled={revoking}
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
              style={{
                background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)',
                color: revoking ? '#8A8F98' : '#f87171',
              }}
              title="Revoke this certificate on-chain">
              {revoking
                ? <svg className="animate-spin w-3 h-3" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                : <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M1.5 1.5l9 9M10.5 1.5l-9 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                  </svg>
              }
              Revoke
            </motion.button>
          )}
        </div>
      </td>
    </motion.tr>
  )
}

function IssuedTable({ records, onRevoke }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }} className="cert-card overflow-hidden">
      <div className="px-5 py-4 flex items-center justify-between"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div>
          <h3 className="font-bold text-primary">Issued Certificates</h3>
          <p className="text-xs text-muted mt-0.5">Click any hash to expand · PDF includes embedded hash for employer verification</p>
        </div>
        <span className="text-sm text-muted">{records.length} total</span>
      </div>

      {records.length === 0 ? (
        <div className="px-5 py-12 text-center">
          <div className="text-4xl mb-3">📜</div>
          <div className="text-primary font-medium mb-1">No certificates issued yet</div>
          <div className="text-muted text-sm">Use the form above to issue your first certificate.</div>
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table className="w-full text-sm" style={{ minWidth: '1000px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                {['Student', 'Degree', 'Date', 'Cert Hash', 'Tx Hash', 'IPFS', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {records.map((r, i) => <IssuedRow key={r.id} r={r} index={i} onRevoke={onRevoke} />)}
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  )
}

export default function UniversityView() {
  const [records, setRecords] = useState([])

  // BUG 1 — load ALL issued certs from localStorage on mount
  useEffect(() => {
    const wallet = localStorage.getItem('wallet')
    if (!wallet) return
    const issuedKey = `issued_${wallet.toLowerCase()}`
    try {
      const stored = JSON.parse(localStorage.getItem(issuedKey) || '[]')
      setRecords(stored)
    } catch {
      setRecords([])
    }
  }, [])

  // BUG 3 — after a successful issue, re-read localStorage so the list is always in sync
  const handleSuccess = () => {
    const wallet = localStorage.getItem('wallet')
    if (!wallet) return
    const issuedKey = `issued_${wallet.toLowerCase()}`
    try {
      const updated = JSON.parse(localStorage.getItem(issuedKey) || '[]')
      setRecords(updated)
    } catch {}
  }

  const handleRevoke = (certHash) => {
    const wallet = localStorage.getItem('wallet') || ''
    const issuedKey = `issued_${wallet.toLowerCase()}`

    setRecords(prev => {
      const next = prev.map(r =>
        r.certHash === certHash ? { ...r, isRevoked: true, status: 'revoked' } : r
      )
      // Persist revoked state back to localStorage
      localStorage.setItem(issuedKey, JSON.stringify(next))
      return next
    })

    // Also mark revoked in the student's cert list
    const updated = JSON.parse(localStorage.getItem(issuedKey) || '[]')
    const target = updated.find(r => r.certHash === certHash)
    if (target) {
      const certsKey = target.studentAddress
        ? `certs_${target.studentAddress.toLowerCase()}`
        : `certs_${target.student.toLowerCase().replace(/\s+/g, '_')}`
      const studentCerts = JSON.parse(localStorage.getItem(certsKey) || '[]')
      const patchedStudent = studentCerts.map(c =>
        c.hash === certHash ? { ...c, isRevoked: true } : c
      )
      localStorage.setItem(certsKey, JSON.stringify(patchedStudent))
    }
  }

  const verified = records.filter(r => !r.isRevoked).length
  const revoked = records.filter(r => r.isRevoked).length

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Issued', value: records.length, icon: '📜', color: '#3B82F6' },
          { label: 'Verified', value: verified, icon: '✓', color: '#22c55e' },
          { label: 'Revoked', value: revoked, icon: '✗', color: '#ef4444' },
        ].map(s => (
          <div key={s.label} className="cert-card p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
              style={{ background: `${s.color}15`, border: `1px solid ${s.color}25` }}>{s.icon}</div>
            <div>
              <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
              <div className="text-xs text-muted">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <IssueCertForm onSuccess={handleSuccess} />
      <IssuedTable records={records} onRevoke={handleRevoke} />
    </div>
  )
}

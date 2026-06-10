import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { verifyCertificate } from '../../utils/blockchain'
import { extractHashFromPDF } from '../../utils/pdfGenerator'
import { getIPFSUrl } from '../../utils/ipfs'

const HISTORY = [
  { hash: '0x1a2b3c4d…ef12', name: 'Alexandra Johnson', degree: 'B.Sc Computer Science', institution: 'MIT', result: 'valid', time: '2 mins ago' },
  { hash: '0x9z8y7x6w…ab34', name: '', degree: '', institution: '', result: 'invalid', time: '1 hour ago' },
]

// ── Verify result ────────────────────────────────────────────────────────────
function VerifyResult({ result, onReset }) {
  if (!result.valid) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="cert-card p-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, rgba(239,68,68,0.12), transparent 70%)' }} />
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)' }}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="12" stroke="#ef4444" strokeWidth="1.5" fill="none"/>
              <path d="M11 11l10 10M21 11l-10 10" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-2" style={{ color: '#ef4444' }}>Certificate Not Found</h3>
          <p className="text-muted text-sm mb-6 max-w-xs mx-auto">
            This hash does not match any certificate recorded on the Ethereum Sepolia blockchain. It may be invalid, tampered, or from a different network.
          </p>
          <button onClick={onReset} className="btn-outline px-6 py-2.5 text-sm">Try Again</button>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="cert-card relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at top, rgba(34,197,94,0.07), transparent 60%)' }} />
      <div className="absolute top-0 inset-x-0 h-px"
        style={{ background: 'linear-gradient(90deg,transparent,rgba(34,197,94,0.5),transparent)' }} />

      <div className="relative p-7">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.3)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L20 7V17L12 22L4 17V7L12 2Z" stroke="#22c55e" strokeWidth="1.5" fill="none"/>
                <path d="M8 12l3 3 5-5" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <div className="font-bold text-primary text-lg">Certificate Verified ✓</div>
              <div className="text-xs text-muted">Authenticated on Ethereum Sepolia</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold text-green-400"
            style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)' }}>
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Valid
          </div>
        </div>

        {/* ── Revoked warning banner ── */}
        {result.isRevoked && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3 p-4 rounded-xl mb-4"
            style={{
              background: 'rgba(239,68,68,0.1)',
              border: '1px solid rgba(239,68,68,0.35)',
            }}
          >
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(239,68,68,0.15)' }}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 3L16 15H2L9 3Z" stroke="#ef4444" strokeWidth="1.4" fill="none" strokeLinejoin="round"/>
                <path d="M9 8v3M9 13h.01" stroke="#ef4444" strokeWidth="1.4" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <div className="font-bold text-sm mb-0.5" style={{ color: '#ef4444' }}>
                ⚠ Certificate Revoked
              </div>
              <div className="text-xs text-muted leading-relaxed">
                This certificate was revoked by the issuing institution and is no longer valid.
                Do not accept it as proof of qualification.
              </div>
            </div>
          </motion.div>
        )}

        <div className="space-y-2 mb-5">
          {[
            { label: 'Student Name',    value: result.studentName, icon: '👤' },
            { label: 'Degree',          value: result.degree,      icon: '🎓' },
            { label: 'Institution',     value: result.institution, icon: '🏛️' },
            { label: 'Issue Date',      value: result.issuedAt,    icon: '📅' },
          ].map(({ label, value, icon }) => (
            <div key={label} className="flex items-start gap-3 p-3.5 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <span className="text-base">{icon}</span>
              <div>
                <div className="text-xs text-muted mb-0.5">{label}</div>
                <div className="font-semibold text-primary text-sm">{value}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-xl flex items-center justify-between mb-5"
          style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)' }}>
          <div>
            <div className="text-xs text-muted mb-0.5">IPFS Document</div>
            <div className="font-mono text-xs" style={{ color: '#A78BFA' }}>
              {result.ipfsHash.slice(0, 28)}…
            </div>
          </div>
          <a href={getIPFSUrl(result.ipfsHash)} target="_blank" rel="noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
            style={{ color: '#A78BFA', background: 'rgba(139,92,246,0.1)' }}>
            View PDF →
          </a>
        </div>

        <div className="flex gap-3">
          <button onClick={onReset} className="flex-1 btn-outline py-2.5 text-sm">Verify Another</button>
        </div>
      </div>
    </motion.div>
  )
}

// ── PDF Upload tab ───────────────────────────────────────────────────────────
function PDFUploadTab({ onVerify }) {
  const [file, setFile] = useState(null)
  const [extracting, setExtracting] = useState(false)
  const [extractedHash, setExtractedHash] = useState(null)
  const [extractError, setExtractError] = useState('')
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef(null)

  const handleFile = async (f) => {
    if (!f) return
    if (!f.name.endsWith('.pdf')) { setExtractError('Please upload a PDF file.'); return }
    setFile(f)
    setExtractError('')
    setExtractedHash(null)
    setExtracting(true)
    try {
      const hash = await extractHashFromPDF(f)
      if (hash) {
        setExtractedHash(hash)
      } else {
        setExtractError('Could not find a CertChain hash in this PDF. Make sure it was issued by CertChain.')
      }
    } catch {
      setExtractError('Failed to read the PDF. Please try again.')
    }
    setExtracting(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const f = e.dataTransfer.files[0]
    if (f) handleFile(f)
  }

  return (
    <div className="space-y-4">
      {/* Drop zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-2xl p-10 flex flex-col items-center gap-4 transition-all duration-200"
        style={{
          background: dragging ? 'rgba(59,130,246,0.08)' : 'rgba(255,255,255,0.02)',
          border: `2px dashed ${dragging ? 'rgba(59,130,246,0.6)' : 'rgba(255,255,255,0.1)'}`,
        }}
      >
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
          style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M5 20v2a2 2 0 002 2h14a2 2 0 002-2v-2M14 4v14M9 9l5-5 5 5" stroke="#3B82F6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        {file ? (
          <div className="text-center">
            <div className="text-primary font-semibold text-sm">{file.name}</div>
            <div className="text-muted text-xs mt-0.5">{(file.size / 1024).toFixed(0)} KB</div>
          </div>
        ) : (
          <div className="text-center">
            <div className="text-primary font-semibold">Drop the CertChain PDF here</div>
            <div className="text-muted text-sm mt-1">or click to browse · PDF files only</div>
          </div>
        )}
        <input ref={inputRef} type="file" accept=".pdf" className="hidden"
          onChange={e => handleFile(e.target.files[0])} />
      </div>

      {/* Status */}
      <AnimatePresence mode="wait">
        {extracting && (
          <motion.div key="extracting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="flex items-center gap-3 p-4 rounded-xl"
            style={{ background: 'rgba(59,130,246,0.07)', border: '1px solid rgba(59,130,246,0.15)' }}>
            <svg className="animate-spin w-4 h-4 flex-shrink-0 text-blue-400" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            <span className="text-sm text-muted">Reading PDF and extracting blockchain hash…</span>
          </motion.div>
        )}

        {extractError && !extracting && (
          <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="flex items-start gap-3 p-4 rounded-xl"
            style={{ background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.2)' }}>
            <span className="text-red-400 flex-shrink-0">⚠</span>
            <span className="text-sm text-muted">{extractError}</span>
          </motion.div>
        )}

        {extractedHash && !extracting && (
          <motion.div key="found" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl space-y-3"
            style={{ background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.2)' }}>
            <div className="flex items-center gap-2 text-sm font-semibold text-green-400">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="6" stroke="#22c55e" strokeWidth="1.2" fill="none"/>
                <path d="M4 7l2 2 4-4" stroke="#22c55e" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
              Hash extracted from PDF
            </div>
            <div className="font-mono text-xs break-all" style={{ color: '#60A5FA' }}>{extractedHash}</div>
            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={() => onVerify(extractedHash)}
              className="w-full py-3 rounded-xl font-semibold text-white text-sm"
              style={{ background: '#3B82F6', boxShadow: '0 0 16px rgba(59,130,246,0.3)' }}>
              Verify this Certificate →
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="p-4 rounded-xl flex items-start gap-3"
        style={{ background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.12)' }}>
        <span className="text-purple-400 flex-shrink-0 mt-0.5">💡</span>
        <p className="text-xs text-muted leading-relaxed">
          Ask the candidate for their <strong className="text-primary">CertChain PDF</strong> — the one downloaded from their student dashboard.
          The blockchain hash is embedded inside. Upload it here and we auto-extract &amp; verify it in seconds.
        </p>
      </div>
    </div>
  )
}

// ── Hash tab ─────────────────────────────────────────────────────────────────
function HashTab({ onVerify }) {
  const [hash, setHash] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!hash.trim()) return
    setLoading(true)
    await onVerify(hash.trim())
    setLoading(false)
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit}>
        <label className="block text-sm font-medium text-muted mb-1.5">Certificate Blockchain Hash</label>
        <input
          className="input-field font-mono text-sm w-full mb-3"
          placeholder="0x1a2b3c4d5e6f7890…"
          value={hash}
          onChange={e => setHash(e.target.value)}
          required
        />
        <motion.button type="submit" disabled={loading || !hash.trim()}
          whileHover={!loading ? { scale: 1.02 } : {}}
          whileTap={!loading ? { scale: 0.98 } : {}}
          className="w-full py-3.5 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all"
          style={{
            background: loading || !hash.trim() ? 'rgba(59,130,246,0.4)' : '#3B82F6',
            boxShadow: !loading && hash.trim() ? '0 0 20px rgba(59,130,246,0.35)' : 'none',
          }}>
          {loading
            ? <><svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4"/><path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Querying blockchain…</>
            : <>Verify on Blockchain</>
          }
        </motion.button>
      </form>
      <div className="p-3.5 rounded-xl flex items-start gap-2.5"
        style={{ background: 'rgba(59,130,246,0.05)', border: '1px solid rgba(59,130,246,0.1)' }}>
        <span className="text-blue-400 text-sm flex-shrink-0">💡</span>
        <p className="text-xs text-muted">
          <strong className="text-primary">Demo:</strong> any hash starting with{' '}
          <code className="text-blue-400 font-mono">0x1</code> → verified. Anything else → invalid.
        </p>
      </div>
    </div>
  )
}

// ── Main ─────────────────────────────────────────────────────────────────────
export default function EmployerView() {
  const [tab, setTab] = useState('pdf') // 'pdf' | 'hash'
  const [result, setResult] = useState(null)
  const [history, setHistory] = useState(HISTORY)

  const runVerify = async (hash) => {
    setResult(null)
    try {
      const data = await verifyCertificate(hash)
      setResult(data)
      setHistory(prev => [{
        hash: hash.length > 16 ? `${hash.slice(0, 10)}…${hash.slice(-4)}` : hash,
        name: data.valid ? data.studentName : '',
        degree: data.valid ? data.degree : '',
        institution: data.valid ? data.institution : '',
        result: data.valid ? 'valid' : 'invalid',
        time: 'just now',
      }, ...prev.slice(0, 9)])
    } catch {
      setResult({ valid: false })
    }
  }

  if (result) {
    return (
      <div className="space-y-6 max-w-2xl">
        <VerifyResult result={result} onReset={() => setResult(null)} />
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Main card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="cert-card relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px"
          style={{ background: 'linear-gradient(90deg,transparent,rgba(59,130,246,0.4),transparent)' }} />

        <div className="p-7 pb-5">
          <h2 className="text-xl font-bold text-primary mb-1">Verify Certificate</h2>
          <p className="text-muted text-sm mb-5">
            Upload the candidate's CertChain PDF <em>or</em> paste their certificate hash directly.
          </p>

          {/* Tab switcher */}
          <div className="flex gap-1 p-1 rounded-xl mb-6"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
            {[
              { id: 'pdf', label: '📄 Upload PDF', desc: 'Recommended' },
              { id: 'hash', label: '# Enter Hash', desc: 'Advanced' },
            ].map(t => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200"
                style={tab === t.id
                  ? { background: 'rgba(59,130,246,0.15)', color: '#60A5FA', border: '1px solid rgba(59,130,246,0.25)' }
                  : { color: '#8A8F98' }}>
                {t.label}
                {t.id === 'pdf' && (
                  <span className="text-xs px-1.5 py-0.5 rounded-full"
                    style={{ background: 'rgba(34,197,94,0.15)', color: '#4ade80', fontSize: '10px' }}>
                    {t.desc}
                  </span>
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={tab}
              initial={{ opacity: 0, x: tab === 'pdf' ? -12 : 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}>
              {tab === 'pdf'
                ? <PDFUploadTab onVerify={runVerify} />
                : <HashTab onVerify={runVerify} />
              }
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* History */}
      <div>
        <h3 className="font-bold text-primary mb-3">Recent Verifications</h3>
        <div className="cert-card overflow-hidden">
          {history.map((item, i) => (
            <div key={i} className="flex items-center justify-between p-4 gap-4"
              style={{ borderBottom: i < history.length - 1 ? '1px solid rgba(255,255,255,0.05)' : undefined }}>
              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-sm font-bold ${
                  item.result === 'valid' ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'
                }`}>
                  {item.result === 'valid' ? '✓' : '✗'}
                </div>
                <div className="min-w-0">
                  {item.result === 'valid'
                    ? <div className="text-sm font-medium text-primary truncate">{item.name} — {item.degree}</div>
                    : <div className="text-sm font-medium" style={{ color: '#ef4444' }}>Invalid certificate</div>
                  }
                  <div className="font-mono text-xs text-muted">{item.hash}</div>
                </div>
              </div>
              <div className="text-xs text-muted flex-shrink-0">{item.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

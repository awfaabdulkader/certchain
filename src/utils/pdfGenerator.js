import { jsPDF } from 'jspdf'

/**
 * Generate a CertChain official certificate PDF.
 * The cert hash is embedded visibly AND in PDF metadata (/Subject)
 * so employers can upload the PDF and auto-extract the hash.
 */
export function generateCertificatePDF({ studentName, degree, institution, date, certHash, txHash, ipfsHash }) {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })
  const W = 297
  const H = 210

  // ── Background ──────────────────────────────────────────────
  doc.setFillColor(252, 252, 255)
  doc.rect(0, 0, W, H, 'F')

  // Outer border (blue)
  doc.setDrawColor(59, 130, 246)
  doc.setLineWidth(1.2)
  doc.rect(8, 8, W - 16, H - 16)

  // Inner border (purple, thin)
  doc.setDrawColor(139, 92, 246)
  doc.setLineWidth(0.4)
  doc.rect(12, 12, W - 24, H - 24)

  // ── Header band ─────────────────────────────────────────────
  doc.setFillColor(59, 130, 246)
  doc.rect(8, 8, W - 16, 22, 'F')

  // Header text
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(9)
  doc.setFont('helvetica', 'bold')
  doc.text('CERTCHAIN', W / 2, 17, { align: 'center' })
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(7)
  doc.text('BLOCKCHAIN-VERIFIED ACADEMIC CERTIFICATE  ·  ETHEREUM SEPOLIA', W / 2, 24, { align: 'center' })

  // Corner hex icons (decorative)
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(11)
  doc.text('⬡', 16, 22)
  doc.text('⬡', W - 18, 22)

  // ── Issuer / institution ─────────────────────────────────────
  doc.setTextColor(100, 116, 139)
  doc.setFontSize(8)
  doc.setFont('helvetica', 'normal')
  doc.text('This is to certify that', W / 2, 42, { align: 'center' })

  // ── Student name ─────────────────────────────────────────────
  doc.setTextColor(15, 23, 42)
  doc.setFontSize(30)
  doc.setFont('helvetica', 'bold')
  doc.text(studentName, W / 2, 60, { align: 'center' })

  // Underline under name
  const nameW = doc.getTextWidth(studentName)
  doc.setDrawColor(139, 92, 246)
  doc.setLineWidth(0.6)
  doc.line(W / 2 - nameW / 2, 63, W / 2 + nameW / 2, 63)

  // ── Completion text ───────────────────────────────────────────
  doc.setTextColor(100, 116, 139)
  doc.setFontSize(9)
  doc.setFont('helvetica', 'normal')
  doc.text('has successfully fulfilled all requirements for the degree of', W / 2, 72, { align: 'center' })

  // ── Degree ────────────────────────────────────────────────────
  doc.setTextColor(59, 130, 246)
  doc.setFontSize(20)
  doc.setFont('helvetica', 'bold')
  doc.text(degree, W / 2, 86, { align: 'center' })

  // ── Institution ───────────────────────────────────────────────
  doc.setTextColor(15, 23, 42)
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.text(institution, W / 2, 96, { align: 'center' })

  // ── Date ──────────────────────────────────────────────────────
  doc.setTextColor(100, 116, 139)
  doc.setFontSize(8.5)
  doc.text(`Date of Issue: ${date}`, W / 2, 104, { align: 'center' })

  // ── Divider ───────────────────────────────────────────────────
  doc.setDrawColor(226, 232, 240)
  doc.setLineWidth(0.3)
  doc.line(30, 112, W - 30, 112)

  // ── Blockchain section ────────────────────────────────────────
  // Light blue bg band
  doc.setFillColor(239, 246, 255)
  doc.rect(8, 115, W - 16, 55, 'F')

  doc.setDrawColor(219, 234, 254)
  doc.setLineWidth(0.3)
  doc.line(8, 115, W - 8, 115)

  // Blockchain heading
  doc.setTextColor(59, 130, 246)
  doc.setFontSize(7.5)
  doc.setFont('helvetica', 'bold')
  doc.text('BLOCKCHAIN VERIFICATION DETAILS', W / 2, 122, { align: 'center' })

  // Hash rows
  const col1 = 20
  const col2 = 65
  const rowH = 8

  const rows = [
    { label: 'Certificate Hash', value: certHash || 'N/A', mono: true, color: [59, 130, 246] },
    { label: 'Transaction Hash', value: txHash || 'N/A', mono: true, color: [100, 116, 139] },
    { label: 'IPFS Document', value: ipfsHash || 'N/A', mono: true, color: [139, 92, 246] },
    { label: 'Verify Online', value: `certchain.io/verify#${certHash ? certHash.slice(0, 20) + '...' : ''}`, mono: false, color: [34, 197, 94] },
  ]

  rows.forEach((row, i) => {
    const y = 131 + i * rowH
    doc.setTextColor(100, 116, 139)
    doc.setFontSize(6.5)
    doc.setFont('helvetica', 'bold')
    doc.text(row.label + ':', col1, y)

    doc.setTextColor(...row.color)
    doc.setFontSize(6.5)
    doc.setFont(row.mono ? 'courier' : 'helvetica', 'normal')
    // Truncate long values to fit
    const maxLen = 90
    const displayVal = row.value.length > maxLen ? row.value.slice(0, maxLen) + '...' : row.value
    doc.text(displayVal, col2, y)
  })

  // ── Footer ────────────────────────────────────────────────────
  doc.setTextColor(148, 163, 184)
  doc.setFontSize(6)
  doc.setFont('helvetica', 'normal')
  doc.text(
    'This certificate is cryptographically secured on the Ethereum Sepolia blockchain. Any alteration renders it invalid.',
    W / 2, 174, { align: 'center' }
  )
  doc.text(
    `Issued by CertChain · ${new Date().toISOString()}`,
    W / 2, 179, { align: 'center' }
  )

  // ── PDF Metadata (used by employer hash extractor) ────────────
  doc.setProperties({
    title: `CertChain Certificate — ${studentName}`,
    subject: `CERTCHAIN_HASH:${certHash}`,
    author: institution,
    keywords: `certchain blockchain certificate ${certHash}`,
    creator: 'CertChain v1.0',
  })

  return doc
}

/**
 * Trigger browser download of the generated PDF.
 */
export function downloadCertificate(certData) {
  const doc = generateCertificatePDF(certData)
  const safeName = certData.studentName.replace(/\s+/g, '_')
  doc.save(`CertChain_${safeName}_${certData.date}.pdf`)
}

/**
 * Extract the CertChain hash from an uploaded PDF file.
 * Reads the raw bytes and searches for:
 *   1. CERTCHAIN_HASH: prefix in PDF metadata (/Subject field)
 *   2. Any 0x + 64 hex chars pattern (fallback)
 */
export async function extractHashFromPDF(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const bytes = new Uint8Array(e.target.result)
      // Build ASCII-safe string from the raw bytes
      let text = ''
      for (let i = 0; i < bytes.length; i++) {
        const b = bytes[i]
        // Keep printable ASCII + common PDF chars
        if (b >= 32 && b < 127) text += String.fromCharCode(b)
        else text += ' '
      }

      // 1. Look for our explicit marker first (most reliable)
      const markerMatch = text.match(/CERTCHAIN_HASH:(0x[a-fA-F0-9]+)/)
      if (markerMatch) {
        resolve(markerMatch[1])
        return
      }

      // 2. Look for /Subject entry in PDF metadata
      const subjectMatch = text.match(/\/Subject\s*\(([^)]+)\)/)
      if (subjectMatch) {
        const inner = subjectMatch[1]
        const hashInSubject = inner.match(/0x[a-fA-F0-9]{10,}/)
        if (hashInSubject) {
          resolve(hashInSubject[0])
          return
        }
      }

      // 3. Fallback: find any Ethereum-style hash (66 chars = 0x + 64 hex)
      const hashMatch = text.match(/0x[a-fA-F0-9]{64}/)
      if (hashMatch) {
        resolve(hashMatch[0])
        return
      }

      // 4. Looser fallback: any 0x + at least 20 hex chars
      const looseMatch = text.match(/0x[a-fA-F0-9]{20,}/)
      if (looseMatch) {
        resolve(looseMatch[0])
        return
      }

      resolve(null)
    }
    reader.onerror = () => reject(new Error('Failed to read PDF'))
    reader.readAsArrayBuffer(file)
  })
}

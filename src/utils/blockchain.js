import { BrowserProvider, Contract, keccak256, toUtf8Bytes } from 'ethers'

export const CERT_CHAIN_ABI = [
  'function issueCert(bytes32 certHash, string studentName, string degree) external',
  'function verifyCert(bytes32 certHash) external view returns (bool valid, string studentName, string degree, bool isRevoked)',
  'function revokeCert(bytes32 certHash) external',
  'function universities(address) external view returns (bool)',
  'function students(address) external view returns (bool)',
  'function addUniversity(address uni) external',
  'function addStudent(address student) external',
  'function removeUniversity(address uni) external',
  'event CertificateIssued(bytes32 indexed certHash, address indexed university, string studentName, string degree)',
]

export const CONTRACT_ADDRESS = '0x3a7316749B90b805939d8B97510a379894308311'

export function getContract(signerOrProvider) {
  return new Contract(CONTRACT_ADDRESS, CERT_CHAIN_ABI, signerOrProvider)
}

export async function connectWallet() {
  if (!window.ethereum) throw new Error('MetaMask not installed')
  const provider = new BrowserProvider(window.ethereum)
  await provider.send('wallet_requestPermissions', [{ eth_accounts: {} }])
  await provider.send('eth_requestAccounts', [])
  const signer = await provider.getSigner()
  return signer.address
}

export async function getWalletRole(address) {
  try {
    const provider = new BrowserProvider(window.ethereum)
    const contract = getContract(provider)
    const [isUniversity, isStudent] = await Promise.all([
      contract.universities(address),
      contract.students(address),
    ])
    if (isUniversity) return 'university'
    if (isStudent) return 'student'
    return 'employer'
  } catch {
    // Contract call failed (wrong network, etc.) — default to employer for demo
    return 'employer'
  }
}

export async function issueCertificate({ studentName, studentAddress, degree, institution, ipfsHash, date }) {
  const provider = new BrowserProvider(window.ethereum)
  const signer = await provider.getSigner()
  const wallet = signer.address
  const contract = getContract(signer)

  const certData = `${studentName}:${degree}:${institution}:${date}:${ipfsHash || ''}`
  const certHash = keccak256(toUtf8Bytes(certData))

  const tx = await contract.issueCert(certHash, studentName, degree)
  const receipt = await tx.wait()
  const txHash = receipt.hash

  const record = {
    id: Date.now(),
    student: studentName,
    studentAddress: studentAddress || '',
    degree,
    institution,
    date,
    certHash,
    txHash,
    ipfs: ipfsHash || '',
    status: 'verified',
    isRevoked: false,
  }

  // Save to university's issued list
  const issuedKey = `issued_${wallet.toLowerCase()}`
  const existing = JSON.parse(localStorage.getItem(issuedKey) || '[]')
  existing.unshift(record)
  localStorage.setItem(issuedKey, JSON.stringify(existing))

  // Save to student's cert list (by wallet address if provided, else by normalized name)
  const certsKey = studentAddress
    ? `certs_${studentAddress.toLowerCase()}`
    : `certs_${studentName.toLowerCase().replace(/\s+/g, '_')}`
  const studentCerts = JSON.parse(localStorage.getItem(certsKey) || '[]')
  studentCerts.unshift({
    id: record.id,
    degree,
    institution,
    date,
    hash: certHash,
    txHash,
    ipfs: ipfsHash || '',
    status: 'verified',
    isRevoked: false,
    color: '#3B82F6',
  })
  localStorage.setItem(certsKey, JSON.stringify(studentCerts))

  return { txHash, certHash }
}

export async function verifyCertificate(certHash) {
  const localRecord = findLocalCertificate(certHash)

  try {
    const provider = new BrowserProvider(window.ethereum)
    const contract = getContract(provider)
    const result = await contract.verifyCert(certHash)

    if (result.valid) {
      return {
        valid: true,
        studentName: result.studentName,
        degree: result.degree,
        institution: localRecord?.institution || 'On-chain institution',
        isRevoked: result.isRevoked,
        issuedAt: localRecord?.date || 'On-chain',
        ipfsHash: localRecord?.ipfs || 'Not linked',
      }
    }
  } catch {
    // If the wallet is on the wrong network or the contract cannot be reached,
    // fall back to locally issued demo records.
  }

  if (localRecord) {
    return {
      valid: !localRecord.isRevoked,
      studentName: localRecord.student || localRecord.studentName || 'Unknown student',
      degree: localRecord.degree || 'Unknown degree',
      institution: localRecord.institution || 'CertChain University',
      isRevoked: Boolean(localRecord.isRevoked),
      issuedAt: localRecord.date || 'Local record',
      ipfsHash: localRecord.ipfs || localRecord.ipfsHash || 'Not linked',
    }
  }

  return { valid: false }
}

export async function revokeCert(certHash) {
  const provider = new BrowserProvider(window.ethereum)
  const signer = await provider.getSigner()
  const contract = getContract(signer)
  const tx = await contract.revokeCert(certHash)
  await tx.wait()
}

export function generateCertHash(studentName, degree, institution, date) {
  const data = `${studentName}:${degree}:${institution}:${date}:${Date.now()}`
  return keccak256(toUtf8Bytes(data))
}

function findLocalCertificate(certHash) {
  const needle = certHash?.toLowerCase()
  if (!needle || typeof localStorage === 'undefined') return null

  for (let i = 0; i < localStorage.length; i += 1) {
    const key = localStorage.key(i)
    if (!key || (!key.startsWith('issued_') && !key.startsWith('certs_'))) continue

    try {
      const records = JSON.parse(localStorage.getItem(key) || '[]')
      if (!Array.isArray(records)) continue

      const found = records.find((record) => {
        const hash = record.certHash || record.hash
        return hash?.toLowerCase() === needle
      })

      if (found) return found
    } catch {
      // Ignore malformed local demo data.
    }
  }

  return null
}

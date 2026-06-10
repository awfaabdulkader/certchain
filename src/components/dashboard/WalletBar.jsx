import { motion, AnimatePresence } from 'framer-motion'
import { useWallet } from '../../hooks/useWallet'

export default function WalletBar() {
  const { account, balance, chainId, isConnecting, isCorrectNetwork, connect, disconnect, switchToSepolia, formatAddress } = useWallet()

  return (
    <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm"
      style={{ background: 'rgba(26,29,31,0.8)', border: '1px solid rgba(255,255,255,0.08)' }}>

      {account ? (
        <>
          {/* Network indicator */}
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
            isCorrectNetwork
              ? 'text-green-400'
              : 'text-yellow-400'
          }`}
            style={{
              background: isCorrectNetwork ? 'rgba(34,197,94,0.1)' : 'rgba(251,191,36,0.1)',
              border: isCorrectNetwork ? '1px solid rgba(34,197,94,0.25)' : '1px solid rgba(251,191,36,0.25)',
            }}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${isCorrectNetwork ? 'bg-green-400 animate-pulse' : 'bg-yellow-400'}`} />
            {isCorrectNetwork ? 'Sepolia' : 'Wrong Network'}
          </div>

          {/* Balance */}
          {balance && (
            <div className="text-muted text-xs hidden sm:block">
              <span className="text-primary font-medium">{balance}</span> ETH
            </div>
          )}

          {/* Address */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
            style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)' }}>
            <div className="w-2 h-2 rounded-full" style={{ background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)' }} />
            <span className="font-mono text-xs text-primary">{formatAddress(account)}</span>
          </div>

          {!isCorrectNetwork && (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={switchToSepolia}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-yellow-400 transition-colors hover:bg-yellow-400/10"
            >
              Switch Network
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={disconnect}
            className="p-1.5 rounded-lg text-muted hover:text-red-400 transition-colors hover:bg-red-400/10"
            title="Disconnect wallet"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M9 2h3a1 1 0 011 1v8a1 1 0 01-1 1H9M1 7h8M6 4L9 7l-3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.button>
        </>
      ) : (
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={connect}
          disabled={isConnecting}
          className="flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-300"
          style={{
            background: 'rgba(246,133,27,0.1)',
            border: '1px solid rgba(246,133,27,0.3)',
            color: '#f6851b',
          }}
        >
          {isConnecting ? (
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
          ) : (
            <div className="w-4 h-4 rounded" style={{ background: 'rgba(246,133,27,0.8)' }} />
          )}
          {isConnecting ? 'Connecting...' : 'Connect MetaMask'}
        </motion.button>
      )}
    </div>
  )
}

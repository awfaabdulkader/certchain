import { useState, useCallback, useEffect } from 'react'
import { BrowserProvider, formatEther } from 'ethers'

export function useWallet() {
  const [account, setAccount] = useState(null)
  const [balance, setBalance] = useState(null)
  const [chainId, setChainId] = useState(null)
  const [isConnecting, setIsConnecting] = useState(false)
  const [error, setError] = useState(null)

  const isMetaMaskAvailable = typeof window !== 'undefined' && !!window.ethereum

  const fetchBalance = useCallback(async (address, provider) => {
    try {
      const bal = await provider.getBalance(address)
      setBalance(parseFloat(formatEther(bal)).toFixed(4))
    } catch { /* ignore */ }
  }, [])

  const connect = useCallback(async () => {
    if (!isMetaMaskAvailable) {
      setError('MetaMask not detected. Please install the MetaMask extension.')
      return
    }
    setIsConnecting(true)
    setError(null)
    try {
      const provider = new BrowserProvider(window.ethereum)
      const accounts = await provider.send('eth_requestAccounts', [])
      const network = await provider.getNetwork()
      setAccount(accounts[0])
      setChainId(Number(network.chainId))
      await fetchBalance(accounts[0], provider)
    } catch (err) {
      setError(err.message || 'Failed to connect wallet')
    } finally {
      setIsConnecting(false)
    }
  }, [isMetaMaskAvailable, fetchBalance])

  const disconnect = useCallback(() => {
    setAccount(null)
    setBalance(null)
    setChainId(null)
  }, [])

  const switchToSepolia = useCallback(async () => {
    if (!window.ethereum) return
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: '0xaa36a7' }], // Sepolia
      })
    } catch (err) {
      if (err.code === 4902) {
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [{
            chainId: '0xaa36a7',
            chainName: 'Sepolia Testnet',
            nativeCurrency: { name: 'SepoliaETH', symbol: 'ETH', decimals: 18 },
            rpcUrls: ['https://rpc.sepolia.org'],
            blockExplorerUrls: ['https://sepolia.etherscan.io'],
          }],
        })
      }
    }
  }, [])

  // Listen for account/chain changes
  useEffect(() => {
    if (!window.ethereum) return
    const handleAccounts = (accounts) => {
      setAccount(accounts[0] || null)
      if (!accounts[0]) { setBalance(null); setChainId(null) }
    }
    const handleChain = (id) => setChainId(parseInt(id, 16))
    window.ethereum.on('accountsChanged', handleAccounts)
    window.ethereum.on('chainChanged', handleChain)
    return () => {
      window.ethereum.removeListener('accountsChanged', handleAccounts)
      window.ethereum.removeListener('chainChanged', handleChain)
    }
  }, [])

  const formatAddress = (addr) =>
    addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : ''

  const isCorrectNetwork = chainId === 11155111 // Sepolia

  return {
    account,
    balance,
    chainId,
    isConnecting,
    error,
    isMetaMaskAvailable,
    isCorrectNetwork,
    connect,
    disconnect,
    switchToSepolia,
    formatAddress,
  }
}

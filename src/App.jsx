import React from 'react'
import './App.css'
import { http, createConfig, WagmiProvider, useConnect , useAccount, useBalance} from 'wagmi'
import { base, mainnet } from 'wagmi/chains'
import { injected } from 'wagmi/connectors'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()

export const config = createConfig({
  chains: [mainnet],
  connectors: [injected()],
  transports: {
    [mainnet.id]: http(),
  },
})

const App = () => { 
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <WalletConnector />
        <EthSend />
      </QueryClientProvider>
    </WagmiProvider>
  )
}

const MyAddress = () => {
  const { address } = useAccount()
  const balance = useBalance({ address: address })  
  return <div>
    <div>Address: {address}</div>
    <div>Balance: {balance.data.formatted}</div>
  </div>
}





const WalletConnector = () => {
  const { connectors, connect } = useConnect()
  return (
    <div>
      {connectors.map((connector) => (
        <button key={connector.uid} onClick={() => connect({ connector })}>
          {connector.name}
        </button>
      ))}
    </div>
  )
}

const EthSend = () => {
  return (
    <div>
      <button>Send 0.1 Eth</button>
    </div>
  )
}

export default App;
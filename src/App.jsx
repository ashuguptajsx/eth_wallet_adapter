import React from 'react'
import './App.css'
import { http, createConfig } from 'wagmi'
import { base, mainnet, optimism } from 'wagmi/chains'
import { injected, metaMask, safe, walletConnect } from 'wagmi/connectors'


const projectId = '<WALLETCONNECT_PROJECT_ID>'

export const config = createConfig({
  chains: [mainnet, base],
  connectors: [
    injected(),
  
  ],
  transports: {
    [mainnet.id]: http(),
    
  },
})

const App = () => {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}> 
        <WalletConnector/>
        <EthSend/>
    </QueryClientProvider>
    </WagmiProvider>  
  )
}


const WalletConnector = () =>{
    return (
      
    )
}




export default App
'use client'

import { PrivyProvider } from '@privy-io/react-auth'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { base } from 'viem/chains'

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000, // 1 minute
        retry: 1,
      },
    },
  }))

  return (
    <QueryClientProvider client={queryClient}>
      <PrivyProvider
        appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID || ''}
        config={{
          // Customize Privy's appearance and behavior
          appearance: {
            theme: 'light',
            accentColor: '#2563eb',
            logo: '/icon-192x192.png',
          },
          // Configure login methods
          loginMethods: ['wallet', 'farcaster'],
          // Configure supported wallets
          supportedChains: [base],
          // Embedded wallet configuration
          embeddedWallets: {
            createOnLogin: 'users-without-wallets',
            requireUserPasswordOnCreate: false,
          },
          // Farcaster configuration
          farcaster: {
            enabled: true,
          },
          // Legal links
          legal: {
            termsAndConditionsUrl: 'https://rightguard.app/terms',
            privacyPolicyUrl: 'https://rightguard.app/privacy',
          },
        }}
      >
        {children}
      </PrivyProvider>
    </QueryClientProvider>
  )
}

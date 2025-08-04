'use client'

import { HeroUIProvider, ToastProvider } from '@heroui/react'
import Script from 'next/script'

export const Provider = ({ children }: { children: React.ReactNode }) => {
  return (
    <HeroUIProvider>
      <Script
        src='https://challenges.cloudflare.com/turnstile/v0/api.js'
        strategy='beforeInteractive'
      />
      <ToastProvider />
      {children}
    </HeroUIProvider>
  )
}

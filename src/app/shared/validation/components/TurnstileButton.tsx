// components/Turnstile.tsx
'use client'

import { useEffect, useRef } from 'react'

interface TurnstileProps {
  onVerify: (token: string) => void
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

export const Turnstile = ({ onVerify }: TurnstileProps) => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !ref.current) return

    if ('turnstile' in window && SITE_KEY) {
      window.turnstile.render(ref.current, {
        sitekey: SITE_KEY,
        callback: onVerify,
        theme: 'light',
      })
    }
  }, [])

  return <div ref={ref} className='cf-turnstile' />
}

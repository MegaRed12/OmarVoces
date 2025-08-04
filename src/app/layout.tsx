import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Footer } from './shared/ui/components/Footer'
import { SocialLinks } from './shared/ui/components/SocialLinks'
import { Provider } from './providers'
import Script from 'next/script'
import Head from 'next/head'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Voces Sin Límite - Omar García',
  description:
    'Descubre Voces Sin Límite, el canal de Omar García donde los viajes, las experiencias de vida y los temas sociales se entrelazan para inspirar, reflexionar y conectar.',
  keywords: [
    'Voces Sin Límite',
    'Omar García',
    'viajes',
    'experiencias',
    'temas sociales',
    'YouTube',
    'reflexiones',
    'documentales personales',
  ],
  openGraph: {
    title: 'Voces Sin Límite - Omar García',
    description:
      'Explora el canal Voces Sin Límite, donde Omar García comparte historias que inspiran y provocan reflexión: viajes, temas sociales y vivencias únicas.',
    url: 'https://omarvocessinlimite.com/',
    siteName: 'Voces Sin Límite',
    images: [
      {
        url: 'https://omarvocessinlimite.com/hero-image.webp',
        width: 1200,
        height: 630,
        alt: 'Voces Sin Límite - Omar García',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Voces Sin Límite - Omar García',
    description:
      'Una mirada honesta y humana sobre viajes, sociedad y experiencias que dejan huella. Sigue a Omar García en Voces Sin Límite.',
    images: ['https://omarvocessinlimite.com/hero-image.webp'],
    creator: '@omar_garcia',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='es'>
      <Script
        src='https://www.googletagmanager.com/gtag/js?id=G-DGBZ7KN9X4'
        strategy='afterInteractive'
      />
      <Script id='google-analytics' strategy='afterInteractive'>
        {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-DGBZ7KN9X4');
          `}
      </Script>
      <Script
        src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4812688480742674'
        strategy='afterInteractive'
        crossOrigin='anonymous'
        async
      />
      <Head>
        <meta name='google-adsense-account' content='ca-pub-4812688480742674'></meta>
      </Head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Provider>
          {children}
          <SocialLinks />
          <Footer />
        </Provider>
      </body>
    </html>
  )
}

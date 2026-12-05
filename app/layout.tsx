import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Бэханзэ эмнэлэг — Уламжлалт анагаах ухаан | Bekhanze Hospital',
  description:
    'Улаанбаатар дахь уламжлалт анагаах ухааны эмнэлэг: судас оношилгоо, тан эмчилгээ, аарцаг нурууны гажиг засал, бариа, физик эмчилгээ. Traditional Mongolian medicine hospital in Ulaanbaatar.',
  generator: 'v0.app',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FFFDF6',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="mn" data-scroll-behavior="smooth" className={`${inter.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

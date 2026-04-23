import type { Metadata } from 'next'
import { Cormorant_Garamond, Syne, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant'
});

const syne = Syne({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne'
});

const jetbrains = JetBrains_Mono({ 
  subsets: ["latin"],
  weight: ['400', '700'],
  variable: '--font-mono'
});

export const metadata: Metadata = {
  title: 'FONAB Services Ltd | Revenue Infrastructure',
  description: 'FONAB installs autonomous revenue infrastructure for Nigerian businesses. Capture enquiries and convert leads 24/7.',
  generator: 'v0.app',
  keywords: 'Revenue infrastructure Nigeria, business automation, AI lead capture, FONAB Services',
  authors: [{ name: 'FONAB Services Ltd' }],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${syne.variable} ${jetbrains.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}


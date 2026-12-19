import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Vira Technologies — Engineering a Smarter Digital Future',
  description:
    'From custom software and intelligent automation to AI-powered solutions and cloud infrastructure, we help businesses transform ambitious ideas into meaningful digital experiences.',
  openGraph: {
    title: 'Vira Technologies — Engineering a Smarter Digital Future',
    description:
      'From custom software and intelligent automation to AI-powered solutions and cloud infrastructure, we help businesses transform ambitious ideas into meaningful digital experiences.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Vira Technologies — Engineering a Smarter Digital Future',
      },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased bg-dark text-midnight">
        {children}
      </body>
    </html>
  )
}

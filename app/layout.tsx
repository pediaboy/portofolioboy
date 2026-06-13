import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Thirafi Thariq Al Idris — Web Developer & Market Trader',
  description: 'Businessman, expert web developer with 10,000+ completed projects, and active market trader across IDX, Forex, and Crypto since 2018.',
  keywords: ['web developer', 'Next.js', 'portfolio', 'trader', 'IDX', 'bandarmologi', 'Thirafi Thariq'],
  authors: [{ name: 'Thirafi Thariq Al Idris' }],
  openGraph: {
    title: 'Thirafi Thariq Al Idris',
    description: 'Businessman. Expert Web Developer. Market Trader.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={{ overflowX: 'hidden', width: '100%', scrollBehavior: 'auto' }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{
        overflowX: 'hidden',
        width: '100%',
        maxWidth: '100vw',
        background: '#020812',
        margin: 0,
        padding: 0,
      }}>
        {children}
      </body>
    </html>
  )
}

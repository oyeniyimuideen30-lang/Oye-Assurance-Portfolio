import type { Metadata } from 'next'
import { Space_Grotesk, Inter, Space_Mono } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-grotesk',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
  display: 'swap',
})

const SITE_TITLE = 'Oyeniyi Muideen Oyetunji | Software QA Engineer / Test Analyst'
const SITE_DESCRIPTION =
  'Software QA Engineer / Test Analyst delivering functional, integration, regression and API testing across fintech, event management, edtech and logistics platforms.'

export const metadata: Metadata = {
  metadataBase: new URL('https://oyeassurance.vercel.app'),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    'Software QA Engineer',
    'Test Analyst',
    'Software Testing',
    'Test Automation',
    'API Testing',
    'Playwright',
    'Cypress',
    'Selenium',
    'Postman',
  ],
  authors: [{ name: 'Oyeniyi Muideen Oyetunji' }],
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: 'https://oyeassurance.vercel.app',
    siteName: 'Oye Assurance',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${spaceMono.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}

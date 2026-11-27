import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Schibsted_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '700', '800'],
  variable: '--display',
  display: 'swap',
})

const schibsted = Schibsted_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--body',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--mono',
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
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: 'https://oyeassurance.vercel.app',
    siteName: 'Oye Assurance',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Oye Assurance — Oyeniyi Muideen Oyetunji, Software QA Engineer / Test Analyst',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/og-image.png'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('oa-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${schibsted.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  )
}

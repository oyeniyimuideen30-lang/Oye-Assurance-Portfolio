import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Oye Assurance | QA Engineer',
  description: 'Senior QA Engineer specialising in functional, API, and automation testing across Fintech, Edtech, and Logistics platforms.',
  keywords: ['QA Engineer', 'Software Testing', 'Test Automation', 'API Testing', 'Cypress', 'Selenium', 'Postman'],
  authors: [{ name: 'Oye Assurance' }],
  openGraph: {
    title: 'Oye Assurance | QA Engineer',
    description: 'Ensuring software quality across Fintech, Edtech & Logistics platforms.',
    url: 'https://oyeassurance.vercel.app',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

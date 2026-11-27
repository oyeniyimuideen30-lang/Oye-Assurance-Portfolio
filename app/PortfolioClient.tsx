'use client'

import { useState, useEffect, useRef } from 'react'
import { LogoMark } from './components/Logo'
import { ThemeToggle } from './components/ThemeToggle'

// ─── Types ───────────────────────────────────────────────────────────────
type NavItem = { label: string; href: string }
type SkillGroup = { category: string; skills: string[] }
type Project = {
  id: string
  caseId: string
  title: string
  type: string
  desc: string
  tags: string[]
  metrics: { label: string; value: string }[]
  repoUrl?: string
  reportUrl?: string
  sampleUrl?: string
}
type Role = {
  company: string
  title: string
  period: string
  isCurrent?: boolean
  note?: string
  bullets: string[]
}
type EducationItem = {
  label: string
  title: string
  issuer?: string
}
type BugReport = {
  id: string
  title: string
  severity: string
  priority: string
  module: string
  environment: string
  preconditions: string
  steps: string[]
  expected: string
  actual: string
  evidence: string
  status: string
}

// ─── Data ────────────────────────────────────────────────────────────────
const BUG_REPORTS: BugReport[] = [
  {
    id: 'BUG-FIN-01',
    title: 'Duplicate debit on checkout timeout retry',
    severity: 'High',
    priority: 'P1',
    module: 'Payment Checkout API',
    environment: 'Sanitized Test Environment · REST API',
    preconditions: 'Customer has an active wallet balance and initiates a checkout request with an idempotency key.',
    steps: [
      'Send a POST checkout request with a valid idempotency key and simulate a 30s gateway timeout.',
      'Retry the same POST checkout request using the identical idempotency key.',
      'Query the transaction ledger endpoint for the customer account.',
    ],
    expected: 'The API returns the original transaction status and debits the wallet only once.',
    actual: 'A second debit record is created in the ledger, charging the wallet twice.',
    evidence: 'Sanitized Postman response log showing two distinct debit entries for one idempotency key',
    status: 'VERIFIED FIXED',
  },
  {
    id: 'BUG-LOG-02',
    title: 'Dispatch assignment fails when shipment weight includes decimals',
    severity: 'Medium',
    priority: 'P2',
    module: 'Logistics Web Portal',
    environment: 'Web Browser (Desktop) · Dispatch Module',
    preconditions: 'Operator is logged into the dispatch portal with at least one available driver.',
    steps: [
      'Create a new shipment booking with package weight set to 12.5 kg.',
      'Open the Dispatch Allocation modal and select an eligible driver.',
      'Click "Assign Driver" to confirm dispatch.',
    ],
    expected: 'The shipment is assigned to the driver and status updates to "Assigned".',
    actual: 'Form submission returns HTTP 400 validation error ("weight must be an integer").',
    evidence: 'Sanitized network payload & validation response capture',
    status: 'CLOSED',
  },
  {
    id: 'BUG-EVT-03',
    title: 'Partial ticket cancellation miscalculates refund total',
    severity: 'High',
    priority: 'P1',
    module: 'Event Ticketing & Payouts',
    environment: 'Web & Mobile Checkout · Refund Flow',
    preconditions: 'Order contains 3 tickets purchased in a single checkout transaction.',
    steps: [
      'Navigate to Order Management and select 1 of 3 tickets for cancellation.',
      'Confirm the partial refund action.',
      'Inspect the refund summary and organizer payout balance.',
    ],
    expected: 'Refund equals the pro-rata ticket price plus applicable refundable fee.',
    actual: 'Refund deducts the full order processing fee from the single ticket refund amount.',
    evidence: 'Sanitized calculation breakdown comparing expected vs. actual refund ledger',
    status: 'RETESTED / CLOSED',
  },
  {
    id: 'BUG-MOB-04',
    title: 'OTP resend countdown resets to 0s when app returns from background',
    severity: 'Low',
    priority: 'P3',
    module: 'Mobile Booking App',
    environment: 'Mobile App (Android / iOS) · Auth Flow',
    preconditions: 'User is on the OTP verification screen with a 60-second resend cooldown active.',
    steps: [
      'Request an OTP code and observe the 60s countdown timer.',
      'Background the application for 10 seconds, then bring it back to the foreground.',
      'Observe the resend countdown timer.',
    ],
    expected: 'Timer resumes accurately at ~50 seconds remaining.',
    actual: 'Timer resets to 0s and enables "Resend OTP" immediately, bypassing client cooldown.',
    evidence: 'Sanitized screen recording & timestamp comparison',
    status: 'OPEN',
  },
]

const NAV: NavItem[] = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#cases' },
  ...(BUG_REPORTS.length > 0 ? [{ label: 'Bug reports', href: '#bugs' }] : []),
  { label: 'Contact', href: '#contact' },
]

const SECTION_IDS = ['about', 'skills', 'cases', 'experience', 'credentials', 'bugs', 'contact']

const TICKER_ITEMS = [
  'Functional Testing',
  'Unit Testing',
  'Integration Testing',
  'Non-Functional Testing',
  'Regression Testing',
  'Smoke Testing',
  'Performance Testing',
  'Security Testing',
  'Usability Testing',
  'Load Testing',
]

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Testing',
    skills: [
      'Functional',
      'System',
      'SIT',
      'End-to-End',
      'Regression',
      'UAT',
      'API',
      'Mobile',
      'Exploratory',
      'Performance',
    ],
  },
  {
    category: 'Automation and API',
    skills: [
      'Playwright',
      'Cypress',
      'Selenium WebDriver',
      'Postman',
      'Newman',
      'JMeter',
      'Python (pytest, requests)',
      'JavaScript',
      'Jest / Supertest',
    ],
  },
  {
    category: 'CI/CD and version control',
    skills: ['GitHub', 'GitHub Actions', 'Jenkins'],
  },
  {
    category: 'QA management and docs',
    skills: [
      'Jira',
      'RTM',
      'Test Plans',
      'Test Cases',
      'Bug Reports',
      'Test Completion Reports',
      'Swagger / OpenAPI',
      'Confluence',
    ],
  },
  {
    category: 'Collaboration',
    skills: ['Slack', 'Microsoft Teams', 'ClickUp', 'Trello'],
  },
]

const PROJECTS: Project[] = [
  {
    id: 'thepinapp',
    caseId: 'CASE-01',
    title: 'ThePinApp — Admin Portal QA',
    type: 'Web Platform',
    desc: 'End-to-end QA test suite covering the full admin portal across 12 modules, including Authentication, Events, Users, Bookings, Payments and Branding. Structured positive/negative scenarios with module-prefixed IDs for traceability.',
    tags: ['Functional', 'Regression', 'Excel', 'Manual'],
    metrics: [
      { label: 'Test Cases', value: '480+' },
      { label: 'Modules', value: '12' },
      { label: 'Coverage', value: 'P + N' },
    ],
  },
  {
    id: 'thepinapp-mobile',
    caseId: 'CASE-02',
    title: 'ThePinApp — Enterprise Mobile',
    type: 'Mobile App',
    desc: 'Comprehensive test documentation for the enterprise mobile app, spanning 51 modules. Built Jest + Supertest API test scripts from a Postman collection covering 22 modules and 130+ backend endpoints.',
    tags: ['API Testing', 'Jest', 'Supertest', 'Mobile'],
    metrics: [
      { label: 'Test Cases', value: '529' },
      { label: 'Modules', value: '51' },
      { label: 'Endpoints', value: '130+' },
    ],
  },
  {
    id: 'moovable',
    caseId: 'CASE-03',
    title: 'Moovable MVP — QA Suite',
    type: 'AI Logistics Platform',
    desc: 'Built a complete 564-case test suite across four platforms: Operator Portal, Business Portal, Driver App, and Admin Portal. Produced a separate 52-case integration test spec for the backend engineering team.',
    tags: ['Multi-platform', 'Integration', 'Regression', 'API'],
    metrics: [
      { label: 'Total Cases', value: '564' },
      { label: 'Platforms', value: '4' },
      { label: 'Integration', value: '52' },
    ],
  },
  {
    id: 'lokaltalent',
    caseId: 'CASE-04',
    title: 'LokaTalent — Role-Separated QA',
    type: 'Service Marketplace',
    desc: 'Designed a role-separated QA test script for a Nigerian service marketplace with distinct Customer, Talent, and Admin test sheets. Structured for parallel execution and clear ownership per role.',
    tags: ['Manual', 'Excel', 'Role-based', 'Marketplace'],
    metrics: [
      { label: 'Total Cases', value: '244' },
      { label: 'Role Sheets', value: '3' },
      { label: 'Domain', value: 'Marketplace' },
    ],
  },
  {
    id: 'lendsqr',
    caseId: 'CASE-05',
    title: 'Lendsqr Adjutor API — Test Pack',
    type: 'Fintech API',
    desc: 'Comprehensive API test pack for the Adjutor API covering Signup, Login, API Key Retrieval, and additional modules. Includes Postman collection and structured QA assessment documentation.',
    tags: ['Postman', 'API', 'Fintech', 'Multi-format'],
    metrics: [
      { label: 'Modules', value: '6+' },
      { label: 'Formats', value: '5' },
      { label: 'Domain', value: 'Fintech' },
    ],
    repoUrl: 'https://github.com/oyeniyimuideen30-lang/Lendsqr-QA-Assessment',
  },
  {
    id: 'vuln-bank',
    caseId: 'CASE-06',
    title: 'Vuln-Bank — Multi-Platform Validation',
    type: 'Fintech Banking',
    desc: 'System Integration Testing (SIT) and API validation across Mobile, Customer Web, and backend APIs. Includes Postman collection, defect log, and test completion results.',
    tags: ['SIT', 'Postman', 'Bug Log', 'Banking'],
    metrics: [
      { label: 'SIT Scripts', value: '150' },
      { label: 'Platforms', value: '3' },
      { label: 'Cycle', value: '4 wks' },
    ],
    repoUrl: 'https://github.com/oyeniyimuideen30-lang/Vul-Bank-validation',
  },
  {
    id: 'bills-payment',
    caseId: 'CASE-07',
    title: 'Bills Payment — API & Automation Suite',
    type: 'Fintech Payments',
    desc: 'Test automation suite and QA documentation for bills payment workflows, covering validation rules, transaction statuses, and Postman API collection assertions.',
    tags: ['Postman', 'Automation', 'Payments', 'API'],
    metrics: [
      { label: 'Suite', value: 'API' },
      { label: 'Domain', value: 'Payments' },
      { label: 'Format', value: 'JSON' },
    ],
    repoUrl: 'https://github.com/oyeniyimuideen30-lang/Bills-payment',
  },
  {
    id: 'pos-controller',
    caseId: 'CASE-08',
    title: 'POS Controller — API & User Stories',
    type: 'Fintech POS',
    desc: 'API documentation and structured POS requirements user stories covering terminal controller endpoints, transaction handling, and bill payment integration.',
    tags: ['API Docs', 'POS', 'Requirements', 'Fintech'],
    metrics: [
      { label: 'Artifacts', value: '3' },
      { label: 'Domain', value: 'POS' },
      { label: 'Format', value: 'MD/CSV' },
    ],
    repoUrl: 'https://github.com/oyeniyimuideen30-lang/POS-controller-api-documentation',
  },
  {
    id: 'b2b-webhook',
    caseId: 'CASE-09',
    title: 'B2B Webhook Integration — QA Pack',
    type: 'API Integration',
    desc: 'Webhook integration guide and B2B user story test specifications validating asynchronous event delivery, payload schemas, and retry behavior.',
    tags: ['Webhooks', 'B2B', 'Integration', 'API'],
    metrics: [
      { label: 'Artifacts', value: '2' },
      { label: 'Type', value: 'Webhook' },
      { label: 'Format', value: 'MD/CSV' },
    ],
    repoUrl: 'https://github.com/oyeniyimuideen30-lang/B2B-webhook-integration',
  },
  {
    id: 'account-creation',
    caseId: 'CASE-10',
    title: 'Digital Banking — Account Creation QA',
    type: 'Core Banking',
    desc: 'Multi-platform test scripts and Postman collection for personal, business, notification, and back-office admin account creation workflows.',
    tags: ['Postman', 'Mobile', 'Back Office', 'Banking'],
    metrics: [
      { label: 'Sheets', value: '3' },
      { label: 'Collection', value: '1' },
      { label: 'Domain', value: 'Banking' },
    ],
    repoUrl: 'https://github.com/oyeniyimuideen30-lang/Account-creation',
  },
  {
    id: 'loan-validation',
    caseId: 'CASE-11',
    title: 'Loan Module — User Story Test Spec',
    type: 'Fintech Lending',
    desc: 'Structured loan module user stories and acceptance criteria covering loan origination, eligibility checks, and repayment validation.',
    tags: ['Lending', 'Test Design', 'CSV', 'Fintech'],
    metrics: [
      { label: 'Module', value: 'Loans' },
      { label: 'Domain', value: 'Fintech' },
      { label: 'Format', value: 'CSV' },
    ],
    repoUrl: 'https://github.com/oyeniyimuideen30-lang/Loan-validation',
  },
]

const ROLES: Role[] = [
  {
    company: 'ThePinApp / SideGlee',
    title: 'QA Engineer & Technical Project Manager',
    period: 'May 2026 – Present',
    isCurrent: true,
    note: 'Event management and ticketing platform',
    bullets: [
      'Defined test scenarios and acceptance criteria for authentication, map search, events, booking/checkout and payouts',
      'Ran functional, integration, regression and API testing across web and mobile, including refunds and withdrawals',
      'Facilitated sprint tracking and defect triage so critical issues were resolved before release',
    ],
  },
  {
    company: 'Moovable',
    title: 'QA Engineer / Test Analyst',
    period: 'September 2025 – Present',
    isCurrent: true,
    note: 'AI logistics platform',
    bullets: [
      'Built structured QA processes and reusable test datasets across Driver, Operator, Business and Admin platforms',
      'Built a 564-case test suite and a 52-case integration test specification',
      'Ran functional, SIT, regression and API testing; tracked coverage with an RTM and logged defects in Jira',
      'Delivered test execution and release-readiness summaries to stakeholders',
    ],
  },
  {
    company: 'LokaTalent',
    title: 'QA Engineer / Test Analyst',
    period: 'May 2026 – August 2026',
    note: 'Service marketplace platform',
    bullets: [
      'Designed positive and negative mobile test scenarios across Customer, Talent and Admin journeys',
      'Validated OTP/social sign-in, KYC submissions, profile rules, media uploads and service setup',
      'Logged defects and retested fixes',
    ],
  },
  {
    company: 'WayaBank MFB',
    title: 'Mobile QA Engineer / Test Analyst',
    period: 'April 2024 – March 2026',
    note: 'Digital microfinance bank',
    bullets: [
      'Joined as the first and only tester and set up a formal testing function',
      'Led validation of account creation, transfers, bill payments, POS, loans and back-office systems',
      'Validated integrations including Afrigo, Mono, NIBSS, Unified Payments, Interswitch, Baxi and BankOne',
      'Acted as QA Lead / Project Coordinator; contributed to growth from 0 to 500+ active users',
    ],
  },
  {
    company: 'Vuln-Bank (CredPal)',
    title: 'QA Engineer / Test Analyst (remote contract)',
    period: 'January 2024 – February 2024',
    bullets: [
      'Completed a planned 6-week test cycle in 4 weeks, enabling early release of customer onboarding',
      'Designed and executed 150 SIT test scripts across mobile and web',
      'Validated authentication and transaction APIs in Postman; delivered the Test Completion Report',
      'Tested consumer credit and buy-now-pay-later flows end-to-end across web and mobile',
      'Executed performance tests with JMeter to validate load handling under peak traffic',
    ],
  },
  {
    company: 'Edukoya',
    title: 'QA Engineer / Test Analyst (fixed-term contract)',
    period: 'November 2023 – January 2024',
    bullets: [
      'Designed 50+ exam grading scenarios using state transition and decision table techniques; zero grading defects found in UAT',
      'Ran SIT, API, regression and UAT cycles on learning features',
    ],
  },
  {
    company: 'WayaQuick',
    title: 'Software QA Specialist (Intern)',
    period: 'January 2023 – September 2023',
    bullets: ['Functional, regression and API testing on web payment processing'],
  },
  {
    company: 'WayaGram',
    title: 'Software QA Tester (Intern)',
    period: 'May 2022 – December 2022',
    bullets: ['Functional and regression testing of mobile features in an Agile team'],
  },
]

const EDUCATION: EducationItem[] = [
  { label: 'Education', title: 'Higher National Diploma (HND), Computer Science' },
  { label: '2024', title: 'Software Testing & Automation', issuer: 'Coursera' },
  { label: '2024', title: 'Diploma in Software Testing', issuer: 'Alison' },
  { label: '2025', title: 'Manual & Automation Testing', issuer: 'Quality Techies' },
]

const RUN_CHECKS = [
  { name: 'Functional and system', detail: 'web, mobile' },
  { name: 'API and integration', detail: 'REST, contracts' },
  { name: 'Regression and UAT', detail: 'every release' },
  { name: 'Automation', detail: 'scripted, in CI' },
  { name: 'Performance', detail: 'load, stress' },
  { name: 'Test documentation', detail: 'plans, suites, reports' },
]

const WHATSAPP_URL =
  'https://wa.me/2348104334688?text=Hi%20Oye%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20QA%20opportunity.'

// ─── Icons ────────────────────────────────────────────────────────────────
function GmailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
    </svg>
  )
}
function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}
function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}
function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  )
}

// ─── Hooks ────────────────────────────────────────────────────────────────
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const updateActive = () => {
      const triggerY = window.innerHeight * 0.4
      let current = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= triggerY && rect.bottom > 100) {
          current = id
        }
      }
      setActive(current)
    }
    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [ids])
  return active
}

// ─── Main Component ───────────────────────────────────────────────────────
export default function PortfolioClient({ hasCv }: { hasCv: boolean }) {
  const active = useActiveSection(SECTION_IDS)
  const [copied, setCopied] = useState(false)
  const phoneRef = useRef<HTMLSpanElement>(null)

  const handleCopyPhone = async () => {
    const txt = '+2348104334688'
    try {
      await navigator.clipboard.writeText(txt)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      const el = phoneRef.current
      if (el) {
        const range = document.createRange()
        range.selectNodeContents(el)
        const sel = window.getSelection()
        sel?.removeAllRanges()
        sel?.addRange(range)
      }
    }
  }

  return (
    <>
      {/* ── FLOATING WHATSAPP ─────────────────────────────────────────── */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="wa-float"
      >
        <WhatsAppIcon size={18} />
        <span className="wa-float-label">Chat on WhatsApp</span>
      </a>

      {/* ── HEADER ────────────────────────────────────────────────────── */}
      <header className="site-header">
        <div className="wrap bar">
          <a className="brand" href="#top" aria-label="Oye Assurance, home">
            <LogoMark size={34} />
            <b>
              Oye<i>Assurance</i>
            </b>
          </a>

          <nav className="header-nav" aria-label="Sections">
            {NAV.map((item) => {
              const targetId = item.href.slice(1)
              const isActive = active === targetId
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={isActive ? 'active' : undefined}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          {hasCv && (
            <a className="btn ghost" href="/Oyeniyi-Muideen-CV.pdf" download>
              Download CV
            </a>
          )}

          <ThemeToggle />
        </div>
      </header>

      {/* ── MAIN ──────────────────────────────────────────────────────── */}
      <main id="top">
        {/* ── HERO ────────────────────────────────────────────────────── */}
        <div className="hero dark">
          <div className="wrap hero-in">
            <div className="hero-grid">
              <div>
                <span className="avail">QA Engineer · Open to remote roles</span>
                <h1>
                  I find what breaks <em>before</em> your users do.
                </h1>
                <p className="role">
                  <b>Oyeniyi Muideen Oyetunji</b>, Software QA Engineer / Test Analyst in Lagos, Nigeria.
                </p>
                <p className="quote">&ldquo;Quality is not an act, it is a habit.&rdquo;</p>
                <div className="cta">
                  <a className="btn primary" href="#contact">
                    Let&apos;s connect
                  </a>
                  <a className="btn" href="#cases">
                    View my projects
                  </a>
                </div>
              </div>

              <div className="runwrap">
                <div className="chips" aria-hidden="true">
                  <span>Test</span>
                  <span>Validate</span>
                  <span>Improve</span>
                </div>
                <aside className="run" aria-label="Sample test run summary">
                  <div className="run-head">
                    <span>RUN #2026-11 / suite: oye.assurance</span>
                    <span>env: staging</span>
                  </div>
                  <ul>
                    {RUN_CHECKS.map((check) => (
                      <li key={check.name}>
                        <span>{check.name}</span>
                        <small>{check.detail}</small>
                        <span className="pill">PASS</span>
                      </li>
                    ))}
                  </ul>
                  <div className="run-foot">
                    <span>6 / 6 checks</span>
                    <b>ALL GREEN</b>
                  </div>
                </aside>
              </div>
            </div>

            <div className="stats">
              <div>
                <b>
                  3<i>+</i>
                </b>
                <span>Years of experience</span>
              </div>
              <div>
                <b>
                  1,300<i>+</i>
                </b>
                <span>Test cases written</span>
              </div>
              <div>
                <b>4</b>
                <span>Platforms covered</span>
              </div>
              <div>
                <b>{ROLES.length}</b>
                <span>Companies served</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── TESTING TYPES MARQUEE ───────────────────────────────────── */}
        <div className="ticker-band" aria-label="Testing types">
          <div className="ticker-inner">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`}>
                <i aria-hidden="true">✓</i>
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* ── CONTENT BAND ────────────────────────────────────────────── */}
        <div className="wrap">
          {/* ── ABOUT ─────────────────────────────────────────────────── */}
          <section id="about" className="content-section">
            <div className="sh">
              <h2>Quality built in, from requirements to release.</h2>
            </div>
            <div className="about">
              <div>
                <p>
                  I&apos;m Oye, a QA engineer who starts at the requirements: I review user flows and API contracts, plan and design tests, execute SIT, regression, API and UAT cycles, and report release readiness. I&apos;m used to being the only tester on a team and building the QA process from scratch.
                </p>
                <p>Currently with Moovable and ThePinApp / SideGlee.</p>
              </div>
              <pre className="code" aria-label="Profile summary">
                <span className="k">role</span>      = <span className="s">&quot;Software QA Engineer / Test Analyst&quot;</span>
                {'\n'}
                <span className="k">location</span>  = <span className="s">&quot;Lagos, Nigeria&quot;</span>
                {'\n'}
                <span className="k">domains</span>   = [<span className="s">&quot;Fintech&quot;</span>, <span className="s">&quot;Event Management&quot;</span>, <span className="s">&quot;Edtech&quot;</span>, <span className="s">&quot;Logistics&quot;</span>]
                {'\n'}
                <span className="k">methods</span>   = [<span className="s">&quot;Agile Scrum&quot;</span>, <span className="s">&quot;SIT&quot;</span>, <span className="s">&quot;UAT&quot;</span>]
                {'\n'}
                <span className="k">now</span>       = [<span className="s">&quot;Moovable&quot;</span>, <span className="s">&quot;ThePinApp / SideGlee&quot;</span>]
              </pre>
            </div>
          </section>

          {/* ── SKILLS ────────────────────────────────────────────────── */}
          <section id="skills" className="content-section">
            <div className="sh">
              <h2>Tools of the trade</h2>
              <p>What I reach for when a build lands on my desk.</p>
            </div>
            <div className="matrix">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category}>
                  <h3>{group.category}</h3>
                  <ul>
                    {group.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* ── PROJECTS (CASE FILES) ─────────────────────────────────── */}
          <section id="cases" className="content-section">
            <div className="sh">
              <h2>Case files</h2>
              <p>A selection of QA ecosystems I&apos;ve built — from test plan to script to structured Excel suite.</p>
            </div>
            <div className="cases">
              {PROJECTS.map((project) => {
                const links = [
                  project.repoUrl ? { label: 'Repository', href: project.repoUrl } : null,
                  project.reportUrl ? { label: 'Test Report', href: project.reportUrl } : null,
                  project.sampleUrl ? { label: 'Sample', href: project.sampleUrl } : null,
                ].filter((l): l is { label: string; href: string } => l !== null)

                return (
                  <article key={project.id} className="case">
                    <div>
                      <span className="id">{project.caseId}</span>
                      <div className="label" style={{ marginTop: 6 }}>
                        {project.type}
                      </div>
                    </div>

                    <div>
                      <h3>{project.title}</h3>
                      <p>{project.desc}</p>
                      <div className="tags">
                        {project.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      {links.length > 0 && (
                        <div className="case-links">
                          {links.map((link) => (
                            <a
                              key={link.label}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {link.label} ↗
                            </a>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="nums">
                      {project.metrics.map((m) => (
                        <div key={m.label}>
                          <b>{m.value}</b>
                          <span>{m.label}</span>
                        </div>
                      ))}
                    </div>
                  </article>
                )
              })}
            </div>
          </section>

          {/* ── EXPERIENCE ────────────────────────────────────────────── */}
          <section id="experience" className="content-section">
            <div className="sh">
              <h2>Where I&apos;ve shipped quality</h2>
              <p>Newest first.</p>
            </div>
            <div className="log">
              {ROLES.map((role) => (
                <div key={`${role.company}-${role.period}`} className="job">
                  <time className={role.isCurrent ? 'now' : undefined}>{role.period}</time>
                  <div>
                    <h3>
                      {role.company}
                      <span>{role.title}</span>
                    </h3>
                    {role.note && <p className="job-note">{role.note}</p>}
                    <ul>
                      {role.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── CREDENTIALS ───────────────────────────────────────────── */}
          <section id="credentials" className="content-section">
            <div className="sh">
              <h2>Credentials and training</h2>
            </div>
            <div className="creds">
              {EDUCATION.map((item) => (
                <div key={`${item.title}-${item.issuer ?? 'degree'}`} className="cred">
                  <span className="label">{item.label}</span>
                  <b>{item.title}</b>
                  {item.issuer && <span className="cred-issuer">{item.issuer}</span>}
                </div>
              ))}
            </div>
          </section>

          {/* ── BUG REPORTS ───────────────────────────────────────────── */}
          {BUG_REPORTS.length > 0 && (
            <section id="bugs" className="content-section">
              <div className="sh">
                <h2>Bug reports, written to be fixed</h2>
                <p>Sanitized samples of how I document a defect so a developer can reproduce it on the first try.</p>
              </div>
              <div className="tickets">
                {BUG_REPORTS.map((bug) => {
                  const statusLower = bug.status.toLowerCase()
                  const pillClass =
                    statusLower === 'open'
                      ? 'pill open'
                      : statusLower.includes('fail')
                        ? 'pill fail'
                        : 'pill'

                  return (
                    <article key={bug.id} className="ticket">
                      <div className="top">
                        <code>
                          {bug.id} · {bug.module}
                        </code>
                        <span className={pillClass}>{bug.status}</span>
                      </div>
                      <h3>{bug.title}</h3>
                      <div className="meta">
                        <span>Severity: {bug.severity}</span>
                        <span>Priority: {bug.priority}</span>
                        <span>{bug.environment}</span>
                      </div>
                      <dl>
                        <div>
                          <dt>Preconditions</dt>
                          <dd>{bug.preconditions}</dd>
                        </div>
                        <div>
                          <dt>Steps to reproduce</dt>
                          <dd>
                            <ol>
                              {bug.steps.map((step, idx) => (
                                <li key={idx}>{step}</li>
                              ))}
                            </ol>
                          </dd>
                        </div>
                        <div>
                          <dt>Expected</dt>
                          <dd className="exp">{bug.expected}</dd>
                        </div>
                        <div>
                          <dt>Actual</dt>
                          <dd className="act">{bug.actual}</dd>
                        </div>
                      </dl>
                      {bug.evidence && <p className="ev">Evidence: {bug.evidence}</p>}
                    </article>
                  )
                })}
              </div>
            </section>
          )}
        </div>

        {/* ── CONTACT & FOOTER BAND ───────────────────────────────────── */}
        <div className="band dark" id="contact">
          <div className="wrap">
            <div className="contact">
              <span className="label" style={{ color: 'var(--mint)' }}>
                Contact
              </span>
              <h2>
                Let&apos;s talk <em>quality.</em>
              </h2>
              <p>
                Open to QA roles (remote only), freelance test engagements, and collaborations. Let&apos;s see how I can help your team ship with confidence.
              </p>
              <div className="cta">
                <a
                  className="btn primary"
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Message on WhatsApp
                </a>
                {hasCv && (
                  <a className="btn" href="/Oyeniyi-Muideen-CV.pdf" download>
                    Download CV
                  </a>
                )}
              </div>

              <div className="num">
                <span ref={phoneRef} id="phone">
                  +234 810 433 4688
                </span>
                <button className="copy" id="copy" type="button" onClick={handleCopyPhone}>
                  {copied ? 'Copied' : 'Copy number'}
                </button>
              </div>

              <div className="social-row">
                <a
                  className="icon-btn"
                  href="mailto:oyeniyimuideen30@gmail.com"
                  aria-label="Send an Email"
                  title="Email: oyeniyimuideen30@gmail.com"
                >
                  <GmailIcon />
                </a>
                <a
                  className="icon-btn"
                  href="https://www.linkedin.com/in/muideen-oyeniyi-93a640368/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <LinkedInIcon />
                </a>
                <a
                  className="icon-btn"
                  href="https://github.com/oyeniyimuideen30-lang"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <GitHubIcon />
                </a>
              </div>
            </div>

            <footer className="site-footer">
              <a className="brand" href="#top" aria-label="Oye Assurance, top">
                <LogoMark size={26} />
                <b>
                  Oye<i>Assurance</i>
                </b>
              </a>
              <span>© {new Date().getFullYear()} Oyeniyi Muideen Oyetunji. Lagos, Nigeria. Open to remote.</span>
            </footer>
          </div>
        </div>
      </main>
    </>
  )
}

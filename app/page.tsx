'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'

// ─── Types ───────────────────────────────────────────────────────────────
type NavItem = { label: string; href: string }
type SkillGroup = { category: string; icon: string; skills: string[] }
type Project = {
  id: string
  title: string
  type: string
  desc: string
  tags: string[]
  metrics: { label: string; value: string }[]
}
type Role = {
  company: string
  title: string
  period: string
  note?: string
  bullets: string[]
}

// ─── Data ────────────────────────────────────────────────────────────────
const NAV: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

const TICKER_ITEMS = [
  '✓  Functional Testing', '✓  Unit Testing', '✓  Integration Testing',
  '✓  NON Functional Testing', '✓  Regression Testing', '✓  Smoke Testing',
  '✓  Performance Testing', '✓  Security Testing', '✓  Usability Testing', '✓  Load Testing',
]

const SKILL_GROUPS: SkillGroup[] = [
  { category: 'Testing & QA', icon: '🧪', skills: ['Functional Testing', 'Regression Testing', 'API Testing', 'Performance Testing', 'Exploratory Testing', 'Mobile Testing'] },
  { category: 'Automation Tools', icon: '⚙️', skills: ['Cypress', 'Selenium WebDriver', 'Postman', 'Newman', 'JMeter', 'Supertest / Jest'] },
  { category: 'Dev & CI/CD', icon: '🔧', skills: ['GitHub', 'Jenkins', 'Jira', 'Swagger / OpenAPI', 'Confluence', 'Trello'] },
  { category: 'Documentation', icon: '📝', skills: ['Test Plans', 'Test Case Authoring', 'Bug Reports', 'API Test Scripts', 'QA Strategy', 'Excel Test Suites'] },
  { category: 'Communication', icon: '💬', skills: ['Slack', 'Microsoft Teams', 'Trello', 'Clickup'] },
]

const PROJECTS: Project[] = [
  {
    id: 'thepinapp',
    title: 'ThePinApp — Admin Portal QA',
    type: 'Web Platform',
    desc: 'End-to-end QA test suite covering the full admin portal across Authentication, Events, Users, Bookings, Payments, and Branding modules. Structured positive/negative scenarios with module-prefixed IDs for traceability.',
    tags: ['Functional', 'Regression', 'Excel', 'Manual'],
    metrics: [{ label: 'Test Cases', value: '480+' }, { label: 'Modules', value: '12' }, { label: 'Coverage', value: 'P + N' }],
  },
  {
    id: 'thepinapp-mobile',
    title: 'ThePinApp — Enterprise Mobile',
    type: 'Mobile App',
    desc: 'Comprehensive test documentation for the enterprise mobile app, spanning 51 modules. Built Jest + Supertest API test scripts from a Postman collection covering 22 modules and 130+ backend endpoints.',
    tags: ['API Testing', 'Jest', 'Supertest', 'Mobile'],
    metrics: [{ label: 'Test Cases', value: '529' }, { label: 'Modules', value: '51' }, { label: 'API Tests', value: '130+' }],
  },
  {
    id: 'moovable',
    title: 'Moovable MVP — QA Suite',
    type: 'AI Logistics Platform',
    desc: 'Built a complete 564-case test suite across four platforms: Operator Portal, Business Portal, Driver App, and Admin Portal. Produced a separate 52-case integration test spec for the backend engineering team.',
    tags: ['Multi-platform', 'Integration', 'Regression', 'API'],
    metrics: [{ label: 'Total Cases', value: '564' }, { label: 'Platforms', value: '4' }, { label: 'Integration Tests', value: '52' }],
  },
  {
    id: 'lokaltalent',
    title: 'LokaTalent — Role-Separated QA',
    type: 'Service Marketplace',
    desc: 'Designed a role-separated QA test script for a Nigerian service marketplace with distinct Customer, Talent, and Admin test sheets. Structured for parallel execution and clear ownership per role.',
    tags: ['Manual', 'Excel', 'Role-based', 'Marketplace'],
    metrics: [{ label: 'Total Cases', value: '244' }, { label: 'Role Sheets', value: '3' }, { label: 'Domain', value: 'Nigeria' }],
  },
  {
    id: 'lendsqr',
    title: 'Lendsqr Adjutor API — Test Pack',
    type: 'Fintech API',
    desc: 'Comprehensive API test pack for the Adjutor API covering Signup, Login, API Key Retrieval, and additional modules. Delivered in Markdown, HTML, Excel, Postman collection, and hosted on GitHub.',
    tags: ['Postman', 'API', 'Fintech', 'Multi-format'],
    metrics: [{ label: 'Modules', value: '6+' }, { label: 'Formats', value: '5' }, { label: 'Domain', value: 'Fintech' }],
  },
]

const ROLES: Role[] = [
  {
    company: 'Moovable',
    title: 'QA Engineer',
    period: '2024 – Present',
    note: 'AI Logistics Platform · Lagos, Nigeria',
    bullets: [
      'Built a 564-case QA test suite across Operator Portal, Business Portal, Driver App, and Admin Portal',
      'Produced a 52-case integration test specification for the backend engineering team',
      'Conducted functional, regression, and API testing on core logistics workflows',
      'Collaborated with cross-functional teams to triage and resolve critical bugs pre-launch',
    ],
  },
  {
    company: 'WayaBank MFB',
    title: 'Founding QA Engineer',
    period: '2023 – 2024',
    note: 'Fintech · Lagos, Nigeria',
    bullets: [
      'Established the QA function from scratch as the founding engineer',
      'Designed test strategies covering mobile banking, transactions, and KYC flows',
      'Led regression cycles ahead of every major release, reducing production defects significantly',
      'Introduced structured test documentation standards adopted across the QA department',
    ],
  },
  {
    company: 'CredPal',
    title: 'QA Engineer',
    period: '2022 – 2023',
    note: 'Fintech · Lagos, Nigeria',
    bullets: [
      'Tested consumer credit and BNPL flows end-to-end across web and mobile',
      'Performed API testing on payment and credit scoring endpoints using Postman',
      'Executed performance tests with JMeter to validate load handling under peak traffic',
    ],
  },
  {
    company: 'Edukoya',
    title: 'QA Engineer',
    period: '2021 – 2022',
    note: 'Edtech · Lagos, Nigeria',
    bullets: [
      'Validated e-learning content delivery, video streaming, and assignment flows',
      'Authored test cases covering student, teacher, and admin portal modules',
      'Worked closely with product and engineering to reduce the bug-escape rate',
    ],
  },
]

const WHATSAPP_URL = 'https://wa.me/2348104334688?text=Hi%20Oye%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20QA%20opportunity.'

// ─── Icons ────────────────────────────────────────────────────────────────
function GmailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" fill="#EA4335"/>
    </svg>
  )
}
function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#0A66C2">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  )
}
function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#E8EAF0">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
    </svg>
  )
}
function WhatsAppIcon({ size = 20, color = "#25D366" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
    </svg>
  )
}
function LocationIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00D4C8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  )
}

// ─── Hooks ────────────────────────────────────────────────────────────────
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const observers: IntersectionObserver[] = []
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id) },
        { threshold: 0.3 }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [ids])
  return active
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])
  return isMobile
}

// ─── Counter ──────────────────────────────────────────────────────────────
function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      obs.disconnect()
      let start = 0
      const step = Math.ceil(target / 60)
      const timer = setInterval(() => {
        start = Math.min(start + step, target)
        setCount(start)
        if (start >= target) clearInterval(timer)
      }, 20)
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [target])
  return <span ref={ref}>{count}{suffix}</span>
}

// ─── Carousel ─────────────────────────────────────────────────────────────
function ProjectCarousel({ projects }: { projects: Project[] }) {
  const [current, setCurrent] = useState(0)
  const total = projects.length
  const isMobile = useIsMobile()
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const next = useCallback(() => setCurrent((c) => (c + 1) % total), [total])
  const prev = useCallback(() => setCurrent((c) => (c - 1 + total) % total), [total])

  useEffect(() => {
    timerRef.current = setInterval(next, 4500)
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [next])

  const resetAndRun = (fn: () => void) => {
    if (timerRef.current) clearInterval(timerRef.current)
    fn()
    timerRef.current = setInterval(next, 4500)
  }

  // Mobile: show 1 card. Desktop: show 3
  const visibleIndexes = isMobile
    ? [current]
    : [
        (current - 1 + total) % total,
        current,
        (current + 1) % total,
      ]

  return (
    <div className="w-full">
      {/* Cards container */}
      <div className={`flex gap-4 md:gap-6 items-stretch justify-center ${isMobile ? 'px-4' : ''}`}>
        {visibleIndexes.map((idx, pos) => {
          const p = projects[idx]
          // On mobile pos is always 0 (center). On desktop center is pos 1
          const isCenter = isMobile ? true : pos === 1

          return (
            <div
              key={`${idx}-${pos}-${isMobile}`}
              className={`
                flex flex-col bg-[#141C2F] border rounded-2xl transition-all duration-500
                ${isMobile
                  ? 'w-full p-6 border-[#00D4C8]/50 shadow-[0_0_30px_rgba(0,212,200,0.12)]'
                  : isCenter
                    ? 'flex-1 max-w-[400px] p-8 border-[#00D4C8]/60 shadow-[0_0_40px_rgba(0,212,200,0.15)] scale-[1.02]'
                    : 'flex-1 max-w-[340px] p-6 border-[#3D4A6B]/40 opacity-60 scale-[0.96]'
                }
              `}
            >
              <span className={`font-mono text-[#00D4C8] bg-[#00D4C8]/10 border border-[#00D4C8]/20 px-2 py-1 rounded self-start mb-3 ${isMobile ? 'text-xs' : 'text-xs'}`}>
                {p.type}
              </span>
              <h3 className={`font-['Space_Grotesk',sans-serif] font-semibold text-[#E8EAF0] leading-snug mb-3 ${isMobile ? 'text-lg' : isCenter ? 'text-xl' : 'text-base'}`}>
                {p.title}
              </h3>
              <p className="text-[#8B95B0] text-sm leading-relaxed mb-5 flex-1">{p.desc}</p>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-2 mb-4 border border-[#3D4A6B]/30 rounded-xl p-3 bg-[#0A0F1E]/60">
                {p.metrics.map((m) => (
                  <div key={m.label} className="text-center">
                    <div className="font-['Space_Grotesk',sans-serif] font-bold text-[#00D4C8] text-lg">{m.value}</div>
                    <div className="text-[#8B95B0] text-[10px] leading-tight mt-0.5">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map((tag) => (
                  <span key={tag} className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#3D4A6B]/30 text-[#8B95B0] border border-[#3D4A6B]/40">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-5 mt-8">
        <button
          onClick={() => resetAndRun(prev)}
          className="w-11 h-11 rounded-full border border-[#3D4A6B]/60 flex items-center justify-center text-[#8B95B0] hover:border-[#00D4C8] hover:text-[#00D4C8] transition-colors text-lg"
          aria-label="Previous"
        >←</button>

        <div className="flex gap-2">
          {projects.map((_, idx) => (
            <button
              key={idx}
              onClick={() => resetAndRun(() => setCurrent(idx))}
              className={`rounded-full transition-all duration-300 ${idx === current ? 'bg-[#00D4C8] w-6 h-2.5' : 'bg-[#3D4A6B]/60 w-2.5 h-2.5'}`}
              aria-label={`Project ${idx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={() => resetAndRun(next)}
          className="w-11 h-11 rounded-full border border-[#3D4A6B]/60 flex items-center justify-center text-[#8B95B0] hover:border-[#00D4C8] hover:text-[#00D4C8] transition-colors text-lg"
          aria-label="Next"
        >→</button>
      </div>

      <p className="text-center font-mono text-[#3D4A6B] text-xs mt-3">{current + 1} / {total}</p>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [typedText, setTypedText] = useState('')
  const fullText = 'Quality is not an act, it is a habit.'
  const active = useActiveSection(['about', 'skills', 'projects', 'experience', 'contact'])

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    let i = 0
    const t = setInterval(() => {
      setTypedText(fullText.slice(0, i + 1))
      i++
      if (i >= fullText.length) clearInterval(t)
    }, 55)
    return () => clearInterval(t)
  }, [])

  return (
    <div
      className="min-h-screen text-[#E8EAF0] overflow-x-hidden"
      style={{
        backgroundColor: '#0A0F1E',
        backgroundImage: `
          radial-gradient(circle at 1px 1px, #1E293B 1.5px, transparent 0),
          linear-gradient(to right, rgba(30,41,59,0.15) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(30,41,59,0.15) 1px, transparent 1px)
        `,
        backgroundSize: '32px 32px',
      }}
    >
      {/* ── FLOATING WHATSAPP ─────────────────────────────────────────── */}
     <a
  href={WHATSAPP_URL}
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-5 right-4 z-50 flex items-center gap-2 bg-[#00D4C8] text-[#0A0F1E] font-semibold text-sm px-4 py-3 rounded-full shadow-[0_4px_24px_rgba(0,212,200,0.3)] hover:bg-[#00A89E] transition-all duration-300"
>
  <WhatsAppIcon size={18} color="#0A0F1E" />
  <span className="hidden sm:inline">Chat on WhatsApp</span>
</a>

      {/* ── NAV ───────────────────────────────────────────────────────── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0A0F1E]/95 backdrop-blur-md border-b border-[#3D4A6B]/40' : ''}`}>
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          {/* Logo */}
<a href="#" className="flex items-center gap-2 group">
  <div className="w-9 h-9 rounded-lg overflow-hidden border border-[#3D4A6B]/40 group-hover:border-[#00D4C8]/50 transition-colors bg-white flex items-center justify-center shrink-0">
    <Image src="/logo.png" alt="Oye Assurance" width={36} height={36} className="object-contain" />
  </div>
</a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-6 lg:gap-8">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={`text-sm font-medium transition-colors ${active === item.href.replace('#', '') ? 'text-[#00D4C8]' : 'text-[#8B95B0] hover:text-[#E8EAF0]'}`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a href="#contact" className="hidden md:inline-flex border border-[#00D4C8] text-[#00D4C8] text-sm font-medium px-4 py-2 rounded hover:bg-[#00D4C8]/10 transition-colors">
            Hire Me
          </a>

          {/* Hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2" aria-label="Menu">
            <div className="flex flex-col gap-1.5">
              <span className={`block w-6 h-0.5 bg-[#E8EAF0] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-6 h-0.5 bg-[#E8EAF0] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-0.5 bg-[#E8EAF0] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="md:hidden bg-[#0A0F1E] border-t border-[#3D4A6B]/40 px-6 py-5 flex flex-col gap-4">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="text-[#8B95B0] hover:text-[#00D4C8] text-base font-medium">
                {item.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)} className="mt-1 border border-[#00D4C8] text-[#00D4C8] text-sm font-medium px-4 py-2.5 rounded text-center">
              Hire Me
            </a>
          </div>
        )}
      </nav>

      {/* ── HERO ──────────────────────────────────────────────────────── */}
    <section className="flex flex-col justify-center pt-24 pb-6 md:pb-12 px-4 sm:px-6 w-full max-w-[90%] xl:max-w-[85%] mx-auto">
        {/* Stack on mobile, side-by-side on desktop */}
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-12 mb-12 md:mb-16">

          {/* Text */}
          <div className="flex-1 w-full max-w-2xl">
            <div className="inline-flex items-center gap-2 border border-[#00D4C8]/30 bg-[#00D4C8]/5 rounded-full px-4 py-1.5 text-xs font-mono text-[#00D4C8] mb-6 md:mb-8">
              <span className="w-2 h-2 bg-[#00D4C8] rounded-full animate-pulse" />
              Available for new opportunities
            </div>

            <h1 className="font-['Space_Grotesk',sans-serif] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-5 md:mb-6">
              OYE
              <br />
              <span className="text-[#00D4C8] teal-glow">ASSURANCE</span>
            </h1>

            <p className="font-mono text-[#8B95B0] text-sm mb-2">— QA Engineer</p>

            <p className="text-[#8B95B0] text-base md:text-lg mb-8 italic font-light min-h-[1.75rem]">
              &ldquo;{typedText}<span className="animate-blink text-[#00D4C8]">|</span>&rdquo;
            </p>

            <p className="text-[#8B95B0] text-sm md:text-base max-w-xl mb-8 leading-relaxed">
              3+ years ensuring software reliability across <strong className="text-[#E8EAF0]">Fintech</strong>,{' '}
              <strong className="text-[#E8EAF0]">Edtech</strong>, and <strong className="text-[#E8EAF0]">Logistics</strong> platforms.
              I build test strategies, author QA suites, and ship automation that catches bugs before users do.
            </p>

            <div className="flex flex-wrap gap-3">
              <a href="#projects" className="bg-[#00D4C8] text-[#0A0F1E] font-semibold px-5 py-3 rounded hover:bg-[#00A89E] transition-colors text-sm">
                View My Work
              </a>
              <a href="#contact" className="border border-[#3D4A6B] text-[#E8EAF0] font-medium px-5 py-3 rounded hover:border-[#00D4C8] transition-colors text-sm">
                Get In Touch
              </a>
            </div>
          </div>

        {/* Postman frame — hidden on very small screens, visible md+ */}
<div className="w-full md:w-auto shrink-0 flex flex-col items-center gap-3 mt-6 md:mt-0">
  <div className="relative w-full max-w-[1000px] md:w-[800px]">
    <div className="absolute -inset-2 rounded-2xl bg-[#FF6C37]/10 blur-xl" />
    <div className="relative rounded-2xl overflow-hidden border border-[#3D4A6B]/60 shadow-[0_8px_40px_rgba(0,0,0,0.5)]">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#1E293B] border-b border-[#3D4A6B]/40">
        <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        <span className="font-mono text-xs text-[#8B95B0] ml-2">Postman — API Testing</span>
      </div>
      {/* Screenshot */}
      <div className="relative w-full h-[250px] sm:h-[220px] md:h-[400px] bg-[#0A0F1E]">
        <Image src="/postman-screen.jpg" alt="Postman API Testing" fill className="object-cover object-top" />
      </div>
    </div>
  </div>
  ...
            <div className="text-center mt-1">
              <p className="font-mono text-xs text-[#8B95B0]">Tool of choice</p>
              <p className="font-['Space_Grotesk',sans-serif] font-semibold text-[#FF6C37] text-sm">Postman</p>
              <p className="font-mono text-[10px] text-[#3D4A6B] mt-0.5">API Testing · Automation · Collections</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 border-t border-[#3D4A6B]/40 pt-8 md:pt-10">
          {[
            { value: 3, suffix: '+', label: 'Years Experience' },
            { value: 1300, suffix: '+', label: 'Test Cases Written' },
            { value: 4, suffix: '', label: 'Platforms Covered' },
            { value: 5, suffix: '', label: 'Companies Served' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-['Space_Grotesk',sans-serif] text-2xl md:text-3xl font-bold text-[#00D4C8]">
                <Counter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-[#8B95B0] text-xs md:text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TICKER ────────────────────────────────────────────────────── */}
      <div className="border-y border-[#3D4A6B]/40 py-3 overflow-hidden bg-[#141C2F]">
        <div className="ticker-wrap">
          <div className="ticker-inner font-mono text-xs text-[#00D4C8]/70 tracking-wide">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} className="mx-6 md:mx-8">{item}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── ABOUT ─────────────────────────────────────────────────────── */}
    <section id="about" className="py-14 md:py-20 px-4 sm:px-6 w-full max-w-[90%] xl:max-w-[85%] mx-auto">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <p className="font-mono text-[#00D4C8] text-xs tracking-widest uppercase mb-4">About</p>
            <h2 className="font-['Space_Grotesk',sans-serif] text-2xl sm:text-3xl md:text-4xl font-bold mb-5">
              The Last Line of Defense Before Production
            </h2>
            <p className="text-[#8B95B0] text-sm md:text-base leading-relaxed mb-4">
              Hi, I&apos;m Oye. I don&apos;t just find bugs; I protect your product&apos;s reputation and your engineering team&apos;s sanity.
            </p>
            <p className="text-[#8B95B0] text-sm md:text-base leading-relaxed mb-4">
              As a QA Engineer with over three years of hands-on experience across fast-paced Fintech, Edtech, and Logistics startups, I specialize in building robust test ecosystems from scratch — structured Excel suites, airtight API test scripts with Postman, and automated pipelines with Cypress and Selenium.
            </p>
            <p className="text-[#8B95B0] text-sm md:text-base leading-relaxed">
              Currently shipping quality with Moovable, ThePin App, and LokoTalent. My goal: ensure your code works flawlessly before users ever see it.
            </p>
          </div>

          {/* Terminal card */}
          <div className="bg-[#141C2F] rounded-xl border border-[#3D4A6B]/40 overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[#3D4A6B]/40">
              <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
              <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
              <span className="w-3 h-3 rounded-full bg-[#28C840]" />
              <span className="font-mono text-xs text-[#8B95B0] ml-2">Oye Assurance:~</span>
            </div>
            <div className="p-4 md:p-6 font-mono text-xs md:text-sm space-y-2.5">
              {[
                { key: 'role', val: 'QA Engineer' },
                { key: 'location', val: 'Lagos, Nigeria' },
                { key: 'experience', val: '3+ years' },
                { key: 'domains', val: 'Fintech | Edutech | Logistics' },
                { key: 'available', val: 'true' },
                { key: 'email', val: 'oyeniyimuideen30@gmail.com' },
                { key: 'whatsapp', val: '+2348104334688' },
              ].map(({ key, val }) => (
                <div key={key} className="flex gap-2 flex-wrap">
                  <span className="text-[#00D4C8] shrink-0">{key}</span>
                  <span className="text-[#3D4A6B]">=</span>
                  <span className="text-[#E8EAF0] break-all">&quot;{val}&quot;</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ────────────────────────────────────────────────────── */}
      <section id="skills" className="py-6 md:py-10 px-4 sm:px-6 w-full max-w-[90%] xl:max-w-[85%] mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <p className="font-mono text-[#00D4C8] text-xs tracking-widest uppercase mb-3">Skills</p>
          <h2 className="font-['Space_Grotesk',sans-serif] text-2xl sm:text-3xl md:text-4xl font-bold">Tools of the trade</h2>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="bg-[#141C2F] border border-[#3D4A6B]/40 rounded-xl p-5 md:p-6 card-glow transition-all duration-300 flex flex-col items-center text-center w-full sm:w-[calc(50%-8px)] lg:w-[calc(20%-14px)] min-w-[160px]"
            >
              <div className="text-2xl md:text-3xl mb-3">{group.icon}</div>
              <h3 className="font-['Space_Grotesk',sans-serif] font-semibold text-[#E8EAF0] mb-3 text-xs md:text-sm uppercase tracking-wide">
                {group.category}
              </h3>
              <ul className="space-y-1.5 w-full">
                {group.skills.map((skill) => (
                  <li key={skill} className="flex items-center justify-center gap-1.5 text-[#8B95B0] text-xs md:text-sm">
                    <span className="text-[#00D4C8] text-xs">▸</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROJECTS ──────────────────────────────────────────────────── */}
     <section id="projects" className="py-6 md:py-10 px-2 sm:px-4 w-full max-w-[90%] xl:max-w-[85%] mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <p className="font-mono text-[#00D4C8] text-xs tracking-widest uppercase mb-3">Projects</p>
          <h2 className="font-['Space_Grotesk',sans-serif] text-2xl sm:text-3xl md:text-4xl font-bold mb-3">Quality, documented</h2>
          <p className="text-[#8B95B0] text-sm max-w-md mx-auto px-4">
            A selection of QA ecosystems I&apos;ve built — from test plan to script to structured Excel suite.
          </p>
        </div>
        <ProjectCarousel projects={PROJECTS} />
      </section>

      {/* ── EXPERIENCE ────────────────────────────────────────────────── */}
      <section id="experience" className="py-6 md:py-10 px-4 sm:px-6 w-full max-w-[90%] xl:max-w-[85%] mx-auto">
        <div className="text-center mb-10 md:mb-14">
          <p className="font-mono text-[#00D4C8] text-xs tracking-widest uppercase mb-3">Experience</p>
          <h2 className="font-['Space_Grotesk',sans-serif] text-2xl sm:text-3xl md:text-4xl font-bold">Where I&apos;ve shipped quality</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          {ROLES.map((role, i) => (
            <div key={i} className="bg-[#141C2F] border border-[#3D4A6B]/40 rounded-xl p-5 md:p-7 card-glow transition-all duration-300 flex flex-col">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="font-['Space_Grotesk',sans-serif] font-bold text-[#E8EAF0] text-base md:text-lg">{role.company}</div>
                  <div className="font-['Space_Grotesk',sans-serif] text-[#00D4C8] font-medium text-sm mt-0.5">{role.title}</div>
                </div>
                <div className="shrink-0 ml-3">
                  <div className="font-mono text-[10px] md:text-xs text-[#8B95B0] bg-[#3D4A6B]/20 border border-[#3D4A6B]/40 px-2.5 py-1 rounded-full whitespace-nowrap">
                    {role.period}
                  </div>
                </div>
              </div>
              {role.note && <div className="font-mono text-[10px] text-[#3D4A6B] mb-3 tracking-wide">{role.note}</div>}
              <div className="h-px bg-[#3D4A6B]/30 mb-3" />
              <ul className="space-y-2 flex-1">
                {role.bullets.map((b, j) => (
                  <li key={j} className="flex items-start gap-2 text-[#8B95B0] text-xs md:text-sm">
                    <span className="text-[#00D4C8] mt-0.5 shrink-0">✓</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── CONTACT ───────────────────────────────────────────────────── */}
      <section id="contact" className="py-6 md:py-10 px-4 sm:px-6 w-full max-w-[90%] xl:max-w-[85%] mx-auto text-center">
        <p className="font-mono text-[#00D4C8] text-xs tracking-widest uppercase mb-3">Contact</p>
        <h2 className="font-['Space_Grotesk',sans-serif] text-2xl sm:text-3xl md:text-4xl font-bold mb-5">Let&apos;s talk quality</h2>
        <p className="text-[#8B95B0] text-sm md:text-base mb-8 leading-relaxed">
          Open to QA roles (remote only), freelance test engagements, and collaborations. Let&apos;s see how I can help your team ship with confidence.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3 mb-8">
          <a href="mailto:oyeniyimuideen30@gmail.com" className="bg-[#00D4C8] text-[#0A0F1E] font-semibold px-7 py-3 rounded hover:bg-[#00A89E] transition-colors text-sm">
            Send an Email
          </a>
          <a
  href={WHATSAPP_URL}
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center justify-center gap-2 bg-[#00D4C8] text-[#0A0F1E] font-semibold px-7 py-3 rounded hover:bg-[#00A89E] transition-colors text-sm"
>
  <WhatsAppIcon size={16} color="#0A0F1E" />
  WhatsApp Me
</a>
        </div>

        <div className="flex justify-center gap-3 flex-wrap">
          {[
            { href: 'mailto:oyeniyimuideen30@gmail.com', icon: <GmailIcon />, title: 'Gmail', hoverClass: 'hover:border-[#EA4335]/60 hover:shadow-[0_0_16px_rgba(234,67,53,0.2)]' },
            { href: 'https://www.linkedin.com/in/muideen-oyeniyi-93a640368', icon: <LinkedInIcon />, title: 'LinkedIn', hoverClass: 'hover:border-[#0A66C2]/60 hover:shadow-[0_0_16px_rgba(10,102,194,0.2)]' },
            { href: 'https://github.com/oyeniyimuideen30-lang', icon: <GitHubIcon />, title: 'GitHub', hoverClass: 'hover:border-[#E8EAF0]/40' },
            { href: WHATSAPP_URL, icon: <WhatsAppIcon size={20} />, title: 'WhatsApp', hoverClass: 'hover:border-[#25D366]/60 hover:shadow-[0_0_16px_rgba(37,211,102,0.2)]' },
          ].map((item) => (
            <a
              key={item.title}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              title={item.title}
              className={`w-12 h-12 rounded-xl bg-[#141C2F] border border-[#3D4A6B]/40 flex items-center justify-center transition-all duration-300 ${item.hoverClass}`}
            >
              {item.icon}
            </a>
          ))}
          <div title="Lagos, Nigeria" className="w-12 h-12 rounded-xl bg-[#141C2F] border border-[#3D4A6B]/40 flex items-center justify-center">
            <LocationIcon />
          </div>
        </div>

        <p className="font-mono text-xs text-[#3D4A6B] mt-5">Lagos, Nigeria · Open to remote</p>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────── */}
      <footer className="border-t border-[#3D4A6B]/40 py-6 px-4 sm:px-6 max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded overflow-hidden border border-[#3D4A6B]/40 bg-white flex items-center justify-center">
            <Image src="/logo.png" alt="Logo" width={28} height={28} className="object-contain" />
          </div>
          <span className="font-mono text-[#00D4C8] font-bold text-sm">
            OYE<span className="text-[#E8EAF0]">ASSURANCE</span>
          </span>
        </div>
        <p className="text-[#8B95B0] text-xs text-center">
          © {new Date().getFullYear()} Oyeniyi Muideen. All Rights Reserved
        </p>
      </footer>
    </div>
  )
}

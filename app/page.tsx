'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

// ─── Types ──────────────────────────────────────────────────────────────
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

// ─── Data ───────────────────────────────────────────────────────────────
const NAV: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

const TICKER_ITEMS = [
  '✓  Functional Testing',
  '✓  Unit Testing',
  '✓  Integration Testing',
  '✓  NON Functional Testing',
  '✓  Regression Testing',
  '✓  Smoke Testing',
  '✓  Performance Testing',
  '✓  Security Testing',
  '✓  Usability Testing',
  '✓  Load Testing',
]

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Testing & QA',
    icon: '🧪',
    skills: ['Functional Testing', 'Regression Testing', 'API Testing', 'Performance Testing', 'Exploratory Testing', 'Mobile Testing'],
  },
  {
    category: 'Automation Tools',
    icon: '⚙️',
    skills: ['Cypress', 'Selenium WebDriver', 'Postman', 'Newman', 'JMeter', 'Supertest / Jest'],
  },
  {
    category: 'Dev & CI/CD',
    icon: '🔧',
    skills: ['GitHub', 'Jenkins', 'Jira', 'Swagger / OpenAPI', 'Confluence', 'Trello'],
  },
  {
    category: 'Documentation',
    icon: '📝',
    skills: ['Test Plans', 'Test Case Authoring', 'Bug Reports', 'API Test Scripts', 'QA Strategy', 'Excel Test Suites'],
  },
  {
    category: 'Communication',
    icon: '💬',
    skills: ['Slack', 'Microsoft Teams', 'Trello', 'Clickup'],
  },
]

const PROJECTS: Project[] = [
  {
    id: 'thepinapp',
    title: 'ThePinApp — Admin Portal QA',
    type: 'Web Platform',
    desc: 'End-to-end QA test suite covering the full admin portal across Authentication, Events, Users, Bookings, Payments, and Branding modules. Structured positive/negative scenarios with module-prefixed IDs for traceability.',
    tags: ['Functional', 'Regression', 'Excel', 'Manual'],
    metrics: [
      { label: 'Test Cases', value: '480+' },
      { label: 'Modules', value: '12' },
      { label: 'Coverage', value: 'P + N' },
    ],
  },
  {
    id: 'thepinapp-mobile',
    title: 'ThePinApp — Enterprise Mobile',
    type: 'Mobile App',
    desc: 'Comprehensive test documentation for the enterprise mobile app, spanning 51 modules. Built Jest + Supertest API test scripts from a Postman collection covering 22 modules and 130+ backend endpoints.',
    tags: ['API Testing', 'Jest', 'Supertest', 'Mobile'],
    metrics: [
      { label: 'Test Cases', value: '529' },
      { label: 'Modules', value: '51' },
      { label: 'API Tests', value: '130+' },
    ],
  },
  {
    id: 'moovable',
    title: 'Moovable MVP — QA Suite',
    type: 'AI Logistics Platform',
    desc: 'Built a complete 564-case test suite across four platforms: Operator Portal, Business Portal, Driver App, and Admin Portal. Produced a separate 52-case integration test spec for the backend engineering team.',
    tags: ['Multi-platform', 'Integration', 'Regression', 'API'],
    metrics: [
      { label: 'Total Cases', value: '564' },
      { label: 'Platforms', value: '4' },
      { label: 'Integration Tests', value: '52' },
    ],
  },
  {
    id: 'lokaltalent',
    title: 'LokaTalent — Role-Separated QA',
    type: 'Service Marketplace',
    desc: 'Designed a role-separated QA test script for a Nigerian service marketplace with distinct Customer, Talent, and Admin test sheets. Structured for parallel execution and clear ownership per role.',
    tags: ['Manual', 'Excel', 'Role-based', 'Marketplace'],
    metrics: [
      { label: 'Total Cases', value: '244' },
      { label: 'Role Sheets', value: '3' },
      { label: 'Domain', value: 'Nigeria' },
    ],
  },
  {
    id: 'lendsqr',
    title: 'Lendsqr Adjutor API — Test Pack',
    type: 'Fintech API',
    desc: 'Comprehensive API test pack for the Adjutor API covering Signup, Login, API Key Retrieval, and additional modules. Delivered in Markdown, HTML, Excel, Postman collection, and hosted on GitHub.',
    tags: ['Postman', 'API', 'Fintech', 'Multi-format'],
    metrics: [
      { label: 'Modules', value: '6+' },
      { label: 'Formats', value: '5' },
      { label: 'Domain', value: 'Fintech' },
    ],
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

// WhatsApp link — opens DM directly
const WHATSAPP_URL = 'https://wa.me/2348104334688?text=Hi%20Oye%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20QA%20opportunity.'

// ─── SVG Icons ───────────────────────────────────────────────────────────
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

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#25D366">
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

// ─── Postman SVG Logo ────────────────────────────────────────────────────
function PostmanLogo({ size = 120 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="100" fill="#FF6C37"/>
      <circle cx="100" cy="100" r="100" fill="url(#postman_grad)"/>
      <defs>
        <radialGradient id="postman_grad" cx="30%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#FF8C5A"/>
          <stop offset="100%" stopColor="#E8431A"/>
        </radialGradient>
      </defs>
      <path d="M55 75 L100 108 L145 75" stroke="white" strokeWidth="5" strokeLinecap="round" fill="none"/>
      <rect x="50" y="72" width="100" height="68" rx="6" stroke="white" strokeWidth="5" fill="none"/>
      <path d="M50 100 L80 118 M150 100 L120 118" stroke="white" strokeWidth="4" strokeLinecap="round"/>
      <path d="M88 100 L112 100 M104 92 L112 100 L104 108" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

// ─── Utility hook ─────────────────────────────────────────────────────────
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

// ─── Animated counter ────────────────────────────────────────────────────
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

// ─── Project Carousel ────────────────────────────────────────────────────
function ProjectCarousel({ projects }: { projects: Project[] }) {
  const VISIBLE = 3
  const [current, setCurrent] = useState(0)
  const total = projects.length
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % total)
  }, [total])

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + total) % total)
  }, [total])

  useEffect(() => {
    timerRef.current = setInterval(next, 4000)
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [next])

  const goTo = (idx: number) => {
    if (timerRef.current) clearInterval(timerRef.current)
    setCurrent(idx)
    timerRef.current = setInterval(next, 4000)
  }

  const handlePrev = () => {
    if (timerRef.current) clearInterval(timerRef.current)
    prev()
    timerRef.current = setInterval(next, 4000)
  }

  const handleNext = () => {
    if (timerRef.current) clearInterval(timerRef.current)
    next()
    timerRef.current = setInterval(next, 4000)
  }

  const visibleIndexes = Array.from({ length: VISIBLE }, (_, i) => (current + i) % total)

  return (
    <div className="w-full">
      <div className="flex gap-5 items-stretch justify-center">
        {visibleIndexes.map((idx, pos) => {
          const p = projects[idx]
          const isCenter = pos === 1
          return (
            <div
              key={`${idx}-${pos}`}
              className={`flex flex-col bg-[#141C2F] border rounded-xl p-6 transition-all duration-500 flex-1 max-w-[340px]
                ${isCenter
                  ? 'border-[#00D4C8]/60 shadow-[0_0_30px_rgba(0,212,200,0.15)] scale-[1.02]'
                  : 'border-[#3D4A6B]/40 opacity-75 scale-[0.97]'
                }`}
            >
              <span className="font-mono text-[#00D4C8] text-xs mb-1">{p.type}</span>
              <h3 className="font-['Space_Grotesk',sans-serif] font-semibold text-base mb-3 text-[#E8EAF0]">{p.title}</h3>
              <p className="text-[#8B95B0] text-sm leading-relaxed mb-5 flex-1">{p.desc}</p>
              <div className="grid grid-cols-3 gap-2 mb-4 border border-[#3D4A6B]/30 rounded-lg p-3 bg-[#0A0F1E]/50">
                {p.metrics.map((m) => (
                  <div key={m.label} className="text-center">
                    <div className="font-['Space_Grotesk',sans-serif] font-bold text-[#00D4C8] text-base">{m.value}</div>
                    <div className="text-[#8B95B0] text-[10px] leading-tight">{m.label}</div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map((tag) => (
                  <span key={tag} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#3D4A6B]/30 text-[#8B95B0] border border-[#3D4A6B]/40">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6 mt-8">
        <button
          onClick={handlePrev}
          className="w-10 h-10 rounded-full border border-[#3D4A6B]/60 flex items-center justify-center text-[#8B95B0] hover:border-[#00D4C8] hover:text-[#00D4C8] transition-colors"
          aria-label="Previous"
        >
          ←
        </button>
        <div className="flex gap-2">
          {projects.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goTo(idx)}
              className={`rounded-full transition-all duration-300 ${idx === current ? 'bg-[#00D4C8] w-6 h-2' : 'bg-[#3D4A6B]/60 w-2 h-2 hover:bg-[#3D4A6B]'}`}
              aria-label={`Go to project ${idx + 1}`}
            />
          ))}
        </div>
        <button
          onClick={handleNext}
          className="w-10 h-10 rounded-full border border-[#3D4A6B]/60 flex items-center justify-center text-[#8B95B0] hover:border-[#00D4C8] hover:text-[#00D4C8] transition-colors"
          aria-label="Next"
        >
          →
        </button>
      </div>
      <p className="text-center font-mono text-[#3D4A6B] text-xs mt-3">{current + 1} / {total}</p>
    </div>
  )
}

// ─── Main Page ───────────────────────────────────────────────────────────
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [typedText, setTypedText] = useState('')
  const fullText = 'Quality is not an act, it is a habit.'

  const active = useActiveSection(['about', 'skills', 'projects', 'experience', 'contact'])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      setTypedText(fullText.slice(0, i + 1))
      i++
      if (i >= fullText.length) clearInterval(timer)
    }, 55)
    return () => clearInterval(timer)
  }, [])

  return (
    <div
      className="min-h-screen text-[#E8EAF0]"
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

      {/* ── FLOATING WHATSAPP BUTTON ──────────────────────────────────── */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        title="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#25D366] text-white font-semibold text-sm px-4 py-3 rounded-full shadow-[0_4px_24px_rgba(37,211,102,0.4)] hover:bg-[#1ebe5d] hover:shadow-[0_4px_32px_rgba(37,211,102,0.6)] transition-all duration-300 group"
      >
        <WhatsAppIcon size={20} />
        <span className="hidden sm:inline">Chat on WhatsApp</span>
      </a>

      {/* ── NAV ──────────────────────────────────────────────────────── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0A0F1E]/95 backdrop-blur-md border-b border-[#3D4A6B]/40' : ''}`}>
        <div className="w-full max-w-[90%] xl:max-w-[50%] mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="font-mono text-[#00D4C8] font-bold tracking-widest text-sm">
            OYE<span className="text-[#E8EAF0]">.QA</span>
          </a>
          <ul className="hidden md:flex items-center gap-8">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={`text-sm font-medium transition-colors ${active === item.href.replace('#', '') ? 'text-[#00D4C8]' : 'text-[#8B95B0] hover:text-[#E8EAF0]'}`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="hidden md:inline-flex items-center gap-2 border border-[#00D4C8] text-[#00D4C8] text-sm font-medium px-4 py-2 rounded hover:bg-[#00D4C8]/10 transition-colors">
            Hire Me
          </a>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 p-1" aria-label="Toggle menu">
            <span className={`block w-6 h-0.5 bg-[#E8EAF0] transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#E8EAF0] transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#E8EAF0] transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-[#0A0F1E]/98 border-t border-[#3D4A6B]/40 px-6 py-6 flex flex-col gap-4">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="text-[#8B95B0] hover:text-[#00D4C8] text-base font-medium transition-colors">
                {item.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)} className="mt-2 border border-[#00D4C8] text-[#00D4C8] text-sm font-medium px-4 py-2 rounded text-center hover:bg-[#00D4C8]/10 transition-colors">
              Hire Me
            </a>
          </div>
        )}
      </nav>

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="min-h-screen flex flex-col justify-center pt-24 pb-12 px-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
          {/* Left: text */}
          <div className="flex-1 max-w-2xl">
            <div className="inline-flex items-center gap-2 border border-[#00D4C8]/30 bg-[#00D4C8]/5 rounded-full px-4 py-1.5 text-xs font-mono text-[#00D4C8] mb-8">
              <span className="w-2 h-2 bg-[#00D4C8] rounded-full animate-pulse" />
              Available for new opportunities
            </div>
            <h1 className="font-['Space_Grotesk',sans-serif] text-5xl md:text-7xl font-bold leading-tight mb-6">
              OYE
              <br />
              <span className="text-[#00D4C8] teal-glow">ASSURANCE</span>
            </h1>
            <p className="font-mono text-[#8B95B0] text-sm mb-2">— QA Engineer</p>
            <p className="text-[#8B95B0] text-lg mb-10 italic font-light min-h-[1.75rem]">
              &ldquo;{typedText}<span className="animate-blink text-[#00D4C8]">|</span>&rdquo;
            </p>
            <p className="text-[#8B95B0] max-w-xl mb-10 leading-relaxed">
              3+ years ensuring software reliability across <strong className="text-[#E8EAF0]">Fintech</strong>,{' '}
              <strong className="text-[#E8EAF0]">Edtech</strong>, and <strong className="text-[#E8EAF0]">Logistics</strong> platforms.
              I build test strategies, author QA suites, and ship automation that catches bugs before users do.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="bg-[#00D4C8] text-[#0A0F1E] font-semibold px-6 py-3 rounded hover:bg-[#00A89E] transition-colors text-sm">
                View My Work
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#25D366] text-white font-semibold px-6 py-3 rounded hover:bg-[#1ebe5d] transition-colors text-sm shadow-[0_2px_12px_rgba(37,211,102,0.3)]"
              >
                <WhatsAppIcon size={16} />
                WhatsApp Me
              </a>
              <a href="#contact" className="border border-[#3D4A6B] text-[#E8EAF0] font-medium px-6 py-3 rounded hover:border-[#00D4C8] transition-colors text-sm">
                Get In Touch
              </a>
            </div>
          </div>

          {/* Right: Postman visual */}
          <div className="shrink-0 flex flex-col items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-[#FF6C37]/20 blur-2xl scale-150" />
              <div className="relative w-48 h-48 rounded-full bg-[#141C2F] border border-[#FF6C37]/30 flex items-center justify-center shadow-[0_0_40px_rgba(255,108,55,0.2)]">
                <PostmanLogo size={110} />
              </div>
            </div>
            <div className="text-center">
              <p className="font-mono text-xs text-[#8B95B0]">Powered by</p>
              <p className="font-['Space_Grotesk',sans-serif] font-semibold text-[#FF6C37] text-sm tracking-wide">Postman</p>
              <p className="font-mono text-[10px] text-[#3D4A6B] mt-1">API Testing · Automation · Collections</p>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-[#3D4A6B]/40 pt-10">
          {[
            { value: 3, suffix: '+', label: 'Years Experience' },
            { value: 1300, suffix: '+', label: 'Test Cases Written' },
            { value: 4, suffix: '', label: 'Platforms Covered' },
            { value: 5, suffix: '', label: 'Companies Served' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-['Space_Grotesk',sans-serif] text-3xl font-bold text-[#00D4C8]">
                <Counter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-[#8B95B0] text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TICKER ───────────────────────────────────────────────────── */}
      <div className="border-y border-[#3D4A6B]/40 py-3 overflow-hidden bg-[#141C2F]">
        <div className="ticker-wrap">
          <div className="ticker-inner font-mono text-xs text-[#00D4C8]/70 tracking-wide">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} className="mx-8">{item}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── ABOUT ────────────────────────────────────────────────────── */}
      <section id="about" className="py-24 px-4 w-full max-w-[90%] xl:max-w-[85%] mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-mono text-[#00D4C8] text-xs tracking-widest uppercase mb-4">About</p>
            <h2 className="font-['Space_Grotesk',sans-serif] text-4xl font-bold mb-6">
              The Last Line of Defense Before Production
            </h2>
            <p className="text-[#8B95B0] leading-relaxed mb-4">
              Hi, I&apos;m Oye. I don&apos;t just find bugs; I protect your product&apos;s reputation and your engineering team&apos;s sanity.
            </p>
            <p className="text-[#8B95B0] leading-relaxed mb-4">
              As a QA Engineer with over three years of hands-on experience across fast-paced Fintech,
              Edtech, and Logistics startups, I specialize in building robust test ecosystems from scratch.
              Whether it&apos;s architecting structured Excel suites, writing airtight API test scripts with Postman,
              or setting up automated pipelines with Cypress and Selenium, I ensure your software behaves exactly the way
              it&apos;s supposed to.
            </p>
            <p className="text-[#8B95B0] leading-relaxed">
              Currently, I&apos;m shipping quality with Moovable (AI-powered logistics), ThePin App (EventTech), and LokoTalent.
              My goal is simple: ensure your code works flawlessly before your users ever see it. Let&apos;s build something bulletproof together.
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
            <div className="p-6 font-mono text-sm space-y-3">
              {[
                { key: 'role', val: 'QA Engineer' },
                { key: 'location', val: 'Lagos, Nigeria' },
                { key: 'experience', val: '3+ years' },
                { key: 'domains', val: 'Fintech | Edutech | Logistics' },
                { key: 'available', val: 'true' },
                { key: 'email', val: 'oyeniyimuideen30@gmail.com' },
                { key: 'whatsapp', val: '+2348104334688' },
              ].map(({ key, val }) => (
                <div key={key} className="flex gap-3 flex-wrap">
                  <span className="text-[#00D4C8]">{key}</span>
                  <span className="text-[#3D4A6B]">=</span>
                  <span className="text-[#E8EAF0] break-all">&quot;{val}&quot;</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────────────────────────────── */}
      <section id="skills" className="py-24 px-4 w-full max-w-[90%] xl:max-w-[85%] mx-auto">
        <div className="text-center mb-12">
          <p className="font-mono text-[#00D4C8] text-xs tracking-widest uppercase mb-4">Skills</p>
          <h2 className="font-['Space_Grotesk',sans-serif] text-4xl font-bold">Tools of the trade</h2>
        </div>
        <div className="flex flex-wrap justify-center gap-5">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="bg-[#141C2F] border border-[#3D4A6B]/40 rounded-xl p-6 card-glow transition-all duration-300 w-full sm:w-[calc(50%-10px)] xl:w-[calc(20%-16px)] min-w-[200px] flex flex-col items-center text-center"
            >
              <div className="text-3xl mb-3">{group.icon}</div>
              <h3 className="font-['Space_Grotesk',sans-serif] font-semibold text-[#E8EAF0] mb-4 text-sm uppercase tracking-wide">
                {group.category}
              </h3>
              <ul className="space-y-2 w-full">
                {group.skills.map((skill) => (
                  <li key={skill} className="flex items-center justify-center gap-2 text-[#8B95B0] text-sm">
                    <span className="text-[#00D4C8] text-xs">▸</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROJECTS CAROUSEL ────────────────────────────────────────── */}
      <section id="projects" className="py-24 px-4 w-full max-w-[95%] xl:max-w-[90%] mx-auto">
        <div className="text-center mb-12">
          <p className="font-mono text-[#00D4C8] text-xs tracking-widest uppercase mb-4">Projects</p>
          <h2 className="font-['Space_Grotesk',sans-serif] text-4xl font-bold mb-4">Quality, documented</h2>
          <p className="text-[#8B95B0] max-w-xl mx-auto">
            A selection of QA ecosystems I&apos;ve built — from test plan to script to structured Excel suite.
          </p>
        </div>
        <ProjectCarousel projects={PROJECTS} />
      </section>

      {/* ── EXPERIENCE ───────────────────────────────────────────────── */}
      <section id="experience" className="py-24 px-4 w-full max-w-[90%] xl:max-w-[85%] mx-auto">
        <div className="text-center mb-14">
          <p className="font-mono text-[#00D4C8] text-xs tracking-widest uppercase mb-4">Experience</p>
          <h2 className="font-['Space_Grotesk',sans-serif] text-4xl font-bold">Where I&apos;ve shipped quality</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {ROLES.map((role, i) => (
            <div key={i} className="bg-[#141C2F] border border-[#3D4A6B]/40 rounded-xl p-7 card-glow transition-all duration-300 flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="font-['Space_Grotesk',sans-serif] font-bold text-[#E8EAF0] text-lg">{role.company}</div>
                  <div className="font-['Space_Grotesk',sans-serif] text-[#00D4C8] font-medium text-sm mt-0.5">{role.title}</div>
                </div>
                <div className="shrink-0 ml-4">
                  <div className="font-mono text-xs text-[#8B95B0] bg-[#3D4A6B]/20 border border-[#3D4A6B]/40 px-3 py-1 rounded-full">
                    {role.period}
                  </div>
                </div>
              </div>
              {role.note && <div className="font-mono text-[10px] text-[#3D4A6B] mb-4 tracking-wide">{role.note}</div>}
              <div className="h-px bg-[#3D4A6B]/30 mb-4" />
              <ul className="space-y-2.5 flex-1">
                {role.bullets.map((b, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-[#8B95B0] text-sm">
                    <span className="text-[#00D4C8] mt-0.5 shrink-0 text-xs">✓</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────────────── */}
      <section id="contact" className="py-24 px-6 max-w-2xl mx-auto text-center">
        <p className="font-mono text-[#00D4C8] text-xs tracking-widest uppercase mb-4">Contact</p>
        <h2 className="font-['Space_Grotesk',sans-serif] text-4xl font-bold mb-6">
          Let&apos;s talk quality
        </h2>
        <p className="text-[#8B95B0] mb-10">
          Open to QA roles (remote or Lagos-based), freelance test engagements, and collaborations.
          Reach out and let&apos;s see how I can help your team ship with confidence.
        </p>

        {/* Primary CTA buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
          <a
            href="mailto:oyeniyimuideen30@gmail.com"
            className="bg-[#00D4C8] text-[#0A0F1E] font-semibold px-8 py-3 rounded hover:bg-[#00A89E] transition-colors"
          >
            Send an Email
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold px-8 py-3 rounded hover:bg-[#1ebe5d] transition-colors shadow-[0_2px_16px_rgba(37,211,102,0.3)]"
          >
            <WhatsAppIcon size={18} />
            WhatsApp Me
          </a>
        </div>

        {/* Icon links — Gmail, LinkedIn, GitHub, WhatsApp, Location */}
        <div className="flex justify-center gap-4 flex-wrap">
          {/* Gmail */}
          <a
            href="mailto:oyeniyimuideen30@gmail.com"
            title="Gmail — oyeniyimuideen30@gmail.com"
            className="w-12 h-12 rounded-xl bg-[#141C2F] border border-[#3D4A6B]/40 flex items-center justify-center hover:border-[#EA4335]/60 hover:shadow-[0_0_16px_rgba(234,67,53,0.2)] transition-all duration-300"
          >
            <GmailIcon />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/muideen-oyeniyi-93a640368"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
            className="w-12 h-12 rounded-xl bg-[#141C2F] border border-[#3D4A6B]/40 flex items-center justify-center hover:border-[#0A66C2]/60 hover:shadow-[0_0_16px_rgba(10,102,194,0.2)] transition-all duration-300"
          >
            <LinkedInIcon />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/oyeniyimuideen30-lang"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
            className="w-12 h-12 rounded-xl bg-[#141C2F] border border-[#3D4A6B]/40 flex items-center justify-center hover:border-[#E8EAF0]/40 hover:shadow-[0_0_16px_rgba(232,234,240,0.1)] transition-all duration-300"
          >
            <GitHubIcon />
          </a>

          {/* WhatsApp */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="WhatsApp — +2348104334688"
            className="w-12 h-12 rounded-xl bg-[#141C2F] border border-[#3D4A6B]/40 flex items-center justify-center hover:border-[#25D366]/60 hover:shadow-[0_0_16px_rgba(37,211,102,0.2)] transition-all duration-300"
          >
            <WhatsAppIcon size={20} />
          </a>

          {/* Location (non-clickable) */}
          <div
            title="Lagos, Nigeria"
            className="w-12 h-12 rounded-xl bg-[#141C2F] border border-[#3D4A6B]/40 flex items-center justify-center cursor-default"
          >
            <LocationIcon />
          </div>
        </div>

        <p className="font-mono text-xs text-[#3D4A6B] mt-6">Lagos, Nigeria · Open to remote</p>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────── */}
      <footer className="border-t border-[#3D4A6B]/40 py-8 px-4 w-full max-w-[90%] xl:max-w-[85%] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-[#00D4C8] font-bold text-sm">
          OYE<span className="text-[#E8EAF0]">ASSURANCE</span>
        </span>
        <p className="text-[#8B95B0] text-xs">
          © {new Date().getFullYear()} Oyeniyi Muideen. All Rights Reserved
        </p>
      </footer>
    </div>
  )
}

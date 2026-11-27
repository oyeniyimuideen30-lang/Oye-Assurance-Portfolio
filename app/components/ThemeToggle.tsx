'use client'

import { useEffect, useState } from 'react'

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    const getEffectiveDark = () => {
      const attr = root.getAttribute('data-theme')
      if (attr === 'dark') return true
      if (attr === 'light') return false
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    setIsDark(getEffectiveDark())

    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      if (!root.getAttribute('data-theme')) {
        setIsDark(mq.matches)
      }
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const toggle = () => {
    const root = document.documentElement
    const cur =
      root.getAttribute('data-theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    const next = cur === 'dark' ? 'light' : 'dark'
    root.setAttribute('data-theme', next)
    setIsDark(next === 'dark')
    try {
      localStorage.setItem('oa-theme', next)
    } catch {
      // Ignore storage errors in restricted/private environments
    }
  }

  return (
    <button
      type="button"
      id="tog"
      className="tog"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  )
}

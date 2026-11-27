import { test, expect } from '@playwright/test'

test.describe('Portfolio smoke tests', () => {
  test('renders all core sections, CV links, and non-zero SSR stats without console errors', async ({ page, request }) => {
    const consoleErrors: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })
    page.on('pageerror', (err) => {
      consoleErrors.push(err.message)
    })

    // Check SSR HTML directly for non-zero stats and all project cards
    const ssrRes = await request.get('/')
    expect(ssrRes.ok()).toBeTruthy()
    const html = await ssrRes.text()
    expect(html).toContain('1300+')
    expect(html).toContain('ThePinApp — Admin Portal QA')
    expect(html).toContain('ThePinApp — Enterprise Mobile')
    expect(html).toContain('Moovable MVP — QA Suite')
    expect(html).toContain('LokaTalent — Role-Separated QA')
    expect(html).toContain('Lendsqr Adjutor API — Test Pack')
    expect(html).toContain('Vuln-Bank — Multi-Platform Validation')
    expect(html).toContain('Bills Payment — API &amp; Automation Suite')

    await page.goto('/')

    await expect(page.getByRole('heading', { level: 1 })).toContainText('OYENIYI')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('MUIDEEN OYETUNJI')

    for (const id of ['about', 'skills', 'projects', 'experience', 'education', 'bug-reports', 'contact']) {
      await expect(page.locator(`#${id}`)).toBeVisible()
    }

    // Download CV buttons in Hero and Contact point to /Oyeniyi-Muideen-CV.pdf
    const cvLinks = page.getByRole('link', { name: 'Download CV' })
    await expect(cvLinks).toHaveCount(2)
    await expect(cvLinks.first()).toHaveAttribute('href', '/Oyeniyi-Muideen-CV.pdf')

    // Sanitized Postman placeholder is rendered instead of postman-screen.jpg
    expect(html).not.toContain('postman-screen.jpg')
    await expect(page.getByText('user@example.com')).toBeVisible()
    await expect(page.getByText('<token>')).toBeVisible()

    // About nav link is not highlighted while hero is in view
    const aboutNavLink = page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'About' })
    await expect(aboutNavLink).not.toHaveClass(/text-\[#00D4C8\]/)

    expect(consoleErrors).toEqual([])
  })

  test('navigation anchors work on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')

    const nav = page.getByRole('navigation', { name: 'Primary navigation' })
    await nav.getByRole('link', { name: 'Experience' }).click()
    await expect(page).toHaveURL(/#experience$/)

    await nav.getByRole('link', { name: 'Bug Reports' }).click()
    await expect(page).toHaveURL(/#bug-reports$/)
  })

  test('carousel controls cycle through projects', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')

    const carousel = page.getByRole('region', { name: 'QA Projects' })
    await expect(carousel.getByText('1 / 11')).toBeVisible()

    await carousel.getByRole('button', { name: 'Next project' }).click()
    await expect(carousel.getByText('2 / 11')).toBeVisible()

    await carousel.getByRole('button', { name: 'Previous project' }).click()
    await expect(carousel.getByText('1 / 11')).toBeVisible()
  })

  test('contact links are accurate and external links have noopener noreferrer', async ({ page }) => {
    await page.goto('/')

    const linkedin = page.getByRole('link', { name: 'LinkedIn' })
    await expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/in/muideen-oyeniyi-93a640368/')
    await expect(linkedin).toHaveAttribute('rel', 'noopener noreferrer')

    const github = page.getByRole('link', { name: 'GitHub' })
    await expect(github).toHaveAttribute('href', 'https://github.com/oyeniyimuideen30-lang')
    await expect(github).toHaveAttribute('rel', 'noopener noreferrer')

    const email = page.getByRole('link', { name: 'Send an Email' })
    await expect(email).toHaveAttribute('href', 'mailto:oyeniyimuideen30@gmail.com')

    const whatsapp = page.getByRole('link', { name: 'WhatsApp Me' })
    await expect(whatsapp).toHaveAttribute('href', /wa\.me\/2348104334688/)
    await expect(whatsapp).toHaveAttribute('rel', 'noopener noreferrer')
  })

  test('mobile menu works and layout has no horizontal overflow across viewports', async ({ page }) => {
    for (const width of [360, 768, 1440]) {
      await page.setViewportSize({ width, height: 800 })
      await page.goto('/')
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      )
      expect(hasOverflow, `Horizontal overflow at ${width}px`).toBe(false)
    }

    await page.setViewportSize({ width: 360, height: 800 })
    await page.goto('/')
    const menuBtn = page.getByRole('button', { name: 'Open navigation menu' })
    await menuBtn.click()
    await expect(page.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true')
    await page.locator('nav a[href="#projects"]').last().click()
    await expect(page).toHaveURL(/#projects$/)
  })
})

import { test, expect } from '@playwright/test'

test.describe('Portfolio smoke tests', () => {
  test('renders all core sections, CV links, test-run card, and non-zero SSR stats without console errors', async ({ page, request }) => {
    const consoleErrors: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })
    page.on('pageerror', (err) => {
      consoleErrors.push(err.message)
    })

    const ssrRes = await request.get('/')
    expect(ssrRes.ok()).toBeTruthy()
    const html = await ssrRes.text()
    expect(html).toContain('1,300')
    expect(html).toContain('RUN #2026-11 / suite: oye.assurance')
    expect(html).not.toContain('Tool of choice')
    expect(html).not.toContain('postman-screen.jpg')
    expect(html).toContain('ThePinApp — Admin Portal QA')
    expect(html).toContain('Loan Module — User Story Test Spec')

    await page.goto('/')

    await expect(page.getByRole('heading', { level: 1 })).toContainText('I find what breaks before your users do.')

    for (const id of ['about', 'skills', 'cases', 'experience', 'credentials', 'bugs', 'contact']) {
      await expect(page.locator(`#${id}`)).toBeVisible()
    }

    // All 11 projects and 4 bug reports render
    await expect(page.locator('#cases article.case')).toHaveCount(11)
    await expect(page.locator('#bugs article.ticket')).toHaveCount(4)

    // Download CV buttons in Header and Contact point to /Oyeniyi-Muideen-CV.pdf
    const cvLinks = page.getByRole('link', { name: 'Download CV' })
    await expect(cvLinks).toHaveCount(2)
    await expect(cvLinks.first()).toHaveAttribute('href', '/Oyeniyi-Muideen-CV.pdf')

    // About nav link is not highlighted while hero is in view
    const aboutNavLink = page.getByRole('navigation', { name: 'Sections' }).getByRole('link', { name: 'About' })
    await expect(aboutNavLink).not.toHaveClass(/active/)

    expect(consoleErrors).toEqual([])
  })

  test('theme toggle switches light/dark and persists across reload', async ({ page }) => {
    await page.goto('/')
    const toggle = page.getByRole('button', { name: 'Toggle light and dark theme' })
    await toggle.click()
    const firstTheme = await page.evaluate(() => document.documentElement.getAttribute('data-theme'))
    expect(firstTheme === 'light' || firstTheme === 'dark').toBeTruthy()

    await page.reload()
    const persistedTheme = await page.evaluate(() => document.documentElement.getAttribute('data-theme'))
    expect(persistedTheme).toBe(firstTheme)

    await toggle.click()
    const toggledTheme = await page.evaluate(() => document.documentElement.getAttribute('data-theme'))
    expect(toggledTheme).toBe(firstTheme === 'dark' ? 'light' : 'dark')
  })

  test('navigation anchors scroll to sections on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')

    const nav = page.getByRole('navigation', { name: 'Sections' })
    await nav.getByRole('link', { name: 'Experience' }).click()
    await expect(page).toHaveURL(/#experience$/)

    await nav.getByRole('link', { name: 'Bug reports' }).click()
    await expect(page).toHaveURL(/#bugs$/)
  })

  test('contact links, floating WhatsApp, and copy number work', async ({ page }) => {
    await page.goto('/')

    const linkedin = page.getByRole('link', { name: 'LinkedIn' })
    await expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/in/muideen-oyeniyi-93a640368/')
    await expect(linkedin).toHaveAttribute('rel', 'noopener noreferrer')

    const github = page.getByRole('link', { name: 'GitHub' })
    await expect(github).toHaveAttribute('href', 'https://github.com/oyeniyimuideen30-lang')
    await expect(github).toHaveAttribute('rel', 'noopener noreferrer')

    const email = page.getByRole('link', { name: 'Send an Email' })
    await expect(email).toHaveAttribute('href', 'mailto:oyeniyimuideen30@gmail.com')

    const waFloat = page.getByRole('link', { name: 'Chat on WhatsApp' })
    await expect(waFloat).toHaveAttribute('href', /wa\.me\/2348104334688/)
    await expect(waFloat).toHaveAttribute('rel', 'noopener noreferrer')

    await expect(page.getByRole('button', { name: 'Copy number' })).toBeVisible()
  })

  test('layout has no horizontal overflow across responsive viewports', async ({ page }) => {
    for (const width of [360, 400, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 })
      await page.goto('/')
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      )
      expect(hasOverflow, `Horizontal overflow at ${width}px`).toBe(false)
    }
  })
})

# Oye Assurance — QA Engineer Portfolio

Personal portfolio for **Oyeniyi Muideen Oyetunji** (Software QA Engineer / Test Analyst), built with **Next.js 14** (App Router), **Tailwind CSS**, and **Playwright** smoke tests.

---

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your browser.

---

## Automated Checks & Playwright Smoke Tests

Run typecheck, lint, production build, and end-to-end smoke tests:

```bash
npx tsc --noEmit
npm run lint
npm run build
npx playwright install chromium
npm run test:e2e
```

### What the Playwright smoke suite (`tests/smoke.spec.ts`) covers
- **SSR & Content Integrity:** Verifies non-zero hero stats and all 5 project cards are present in server-rendered HTML, all core sections render (`#about`, `#skills`, `#projects`, `#experience`, `#education`, `#contact`), and no console/page errors occur.
- **Navigation:** Verifies desktop anchor links (`#experience`, `#education`) and the mobile hamburger menu (`360px` viewport).
- **Project Carousel:** Verifies Next/Previous controls cycle project slides (`1 / 5` ↔ `2 / 5`).
- **Contact & Security:** Verifies Gmail, LinkedIn, GitHub, and WhatsApp links and `rel="noopener noreferrer"` on external links.
- **Responsive Layout:** Verifies zero horizontal overflow at `360px`, `768px`, and `1440px`.

CI runs these checks automatically on every push and pull request via `.github/workflows/ci.yml`.

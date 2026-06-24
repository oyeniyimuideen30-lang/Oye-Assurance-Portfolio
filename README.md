# Oye QA Portfolio

Personal portfolio site for Oyeniyi Muideen Oyetunji — QA Engineer.

Built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**.

---

## 🚀 How to run locally

1. Open a terminal in VS Code (Terminal → New Terminal)
2. Navigate into the project folder:
   ```bash
   cd path/to/oye-portfolio
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Open **http://localhost:3000** in your browser.

---

## 🌐 How to deploy on Vercel (free)

### Option A — Vercel CLI (easiest from VS Code)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```
2. In your terminal, run:
   ```bash
   vercel
   ```
3. Follow the prompts — it will ask you to log in and confirm settings.
4. Your site goes live at `https://your-project-name.vercel.app`

### Option B — GitHub + Vercel Dashboard

1. Push this folder to a new GitHub repo
2. Go to https://vercel.com → New Project
3. Import your GitHub repo
4. Vercel auto-detects Next.js — click **Deploy**
5. Live in ~2 minutes ✓

---

## ✏️ How to personalise

All content is in **`app/page.tsx`** — no database, no CMS.

| What to change | Where in page.tsx |
|---|---|
| Your name & tagline | `HERO` section |
| Stats (years, cases) | `stats` array in HERO |
| About text | `ABOUT` section |
| Skills list | `SKILL_GROUPS` array |
| Projects | `PROJECTS` array |
| Work history | `ROLES` array |
| Contact email/LinkedIn | `CONTACT` section |

---

## 🎨 Colours (easy to change in tailwind.config.js)

| Token | Hex | Usage |
|---|---|---|
| navy | #0A0F1E | Background |
| teal | #00D4C8 | Accent / highlights |
| snow | #E8EAF0 | Body text |
| muted | #8B95B0 | Secondary text |
| navy-card | #141C2F | Card backgrounds |

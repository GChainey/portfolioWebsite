// Website study: the brand hub (prototypes repo, brand/guidelines/index.html), the same brand kit with two
// doors: Human (guidelines to read) and Agent (files and a prompt to hand an agent). Serve the prototypes
// repo root, then record:
//
//   (cd <prototypes repo> && python3 -m http.server 8978)
//   npm run replays:record -- scripts/replays/website.mjs [website/brand-hub] --base http://localhost:8978 --out public/replays
import { record } from 'html-recording'

const which = process.argv[2]
const want = (name) => !which || which === name
const VIEWPORT = { width: 1280, height: 800 }
const GLIDE = 560

// The hub → Human (the guidelines, Production) → Agent → Marketing assets (paste BRAND.md into any chat)
if (want('website/brand-hub')) await record('website/brand-hub', async (r) => {
  const { page } = r
  await r.goto('/brand/guidelines/index.html')
  await r.start()
  await r.wait(1400)
  await r.click(page.locator('[data-door-link="human"]').first(), { after: 1800, duration: GLIDE })
  await r.scroll(420, { duration: 900 })
  await r.wait(1200)
  await r.click(page.locator('[data-door-link="agent"]').first(), { after: 1600, duration: GLIDE })
  await r.click(page.getByRole('link', { name: 'Marketing assets' }).first(), { after: 1400, duration: GLIDE })
  await r.moveTo(page.getByRole('button', { name: /Copy BRAND\.md/ }).first(), { duration: GLIDE })
  await r.wait(2400)
}, { viewport: VIEWPORT })

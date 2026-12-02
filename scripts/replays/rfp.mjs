// RFP study (DAISY): one prototype, three clients. Cumberland (council), NSW Planning (State
// significant development) and Polska, switched from the sidebar tenancy switcher; and a State
// significant case through today's case pages.
//
// Needs DesignConfigurator with the SSD statewide tenancy (enterpriseaigroup/DesignConfigurator
// PR #83) running locally, e.g. `npx vite --port 55190` in a worktree of that branch.
//
//   npm run replays:record -- scripts/replays/rfp.mjs [rfp/tenancy-switch] --base http://localhost:55190 --out public/replays
//   npm run replays                    # edit in Recording Studio
//
// Names carry the study folder (rfp/…) so recordings land in public/replays/rfp/ and their
// assets in the shared public/replays/assets/.
import { record } from 'html-recording'

const which = process.argv[2]
const VIEWPORT = { width: 1440, height: 900 }
const GLIDE = 380 // cursor glide in ms (the recorder's default is 650)

// Every page load: hide the mesurer dev toolbar; the sidebar collapsed (icon rail) unless the
// clip needs its header (the tenancy switcher)
const setupWith = (collapsed) => async (context) => {
  await context.addInitScript((collapsed) => {
    try { localStorage.setItem('daisy-sidebar-collapsed', String(collapsed)) } catch {}
    const style = () => {
      const el = document.createElement('style')
      el.textContent = '.mesurer-root { display: none !important; }'
      document.head.appendChild(el)
    }
    if (document.head) style()
    else document.addEventListener('DOMContentLoaded', style)
  }, collapsed)
}

// Council → State → Polska from the tenancy switcher: the same caseload, each client's own data
if (!which || which === 'rfp/tenancy-switch') await record('rfp/tenancy-switch', async (r) => {
  const { page } = r
  await r.goto('/select-tenancy')
  await page.getByText('Cumberland Council', { exact: true }).first().click()
  await page.getByRole('heading', { name: 'Future State' }).click()
  await page.getByRole('heading', { name: 'Daisy Assess' }).click()
  await page.getByRole('table').first().waitFor()
  await page.waitForTimeout(600)
  await r.start()
  await r.wait(1400)

  const switcher = () => page.locator('[aria-haspopup="menu"][data-sidebar="menu-button"]')
  const pick = async (name) => {
    await r.click(switcher(), { after: 900, duration: GLIDE })
    await r.click(page.getByRole('menuitem', { name: new RegExp(name) }), { after: 400, duration: GLIDE })
    await page.getByRole('table').first().waitFor()
    await r.wait(1800)
    await r.moveTo({ x: 840, y: 620 }, { duration: GLIDE })
    await r.scroll(240)
    await r.wait(1300)
    await r.scroll(-240, { duration: 500 })
  }
  await pick('NSW Planning')
  await pick('Polska')
  await r.wait(600)
}, { viewport: VIEWPORT, setup: setupWith(false) })

// A State significant case in today's case pages: SEARs, exhibition, assessment
if (!which || which === 'rfp/ssd-case') await record('rfp/ssd-case', async (r) => {
  const { page } = r
  await r.goto('/select-tenancy')
  await page.getByText('State Significant Development', { exact: true }).first().click()
  await page.getByRole('heading', { name: 'English' }).click()
  await page.getByRole('heading', { name: 'Daisy Assess' }).click()
  await page.getByRole('table').first().waitFor()
  await page.waitForTimeout(600)
  await r.start()
  await r.wait(900)
  await r.click(page.getByText('18 Archbold Road, Eastern Creek NSW 2766'), { after: 1800, duration: GLIDE })
  await r.click(page.getByRole('button', { name: 'Continue to exhibition' }), { after: 2000, duration: GLIDE })
  await r.click(page.getByRole('button', { name: 'Continue to assessment' }), { after: 1000, duration: GLIDE })
  await r.moveTo({ x: 820, y: 600 }, { duration: GLIDE })
  await r.scroll(420)
  await r.wait(2000)
}, { viewport: VIEWPORT, setup: setupWith(true) })

// The document viewer draws PDF pages on <canvas>, which rrweb can't record: once a page has drawn,
// put an <img> of it in front (same box), so the replay shows the page
const setupPdf = async (context) => {
  await setupWith(true)(context)
  await context.addInitScript(() => {
    setInterval(() => {
      for (const cv of document.querySelectorAll('canvas:not([data-rr-swapped])')) {
        if (!cv.width || !cv.height || !cv.isConnected) continue
        let url
        try { url = cv.toDataURL('image/webp', 0.86) } catch { continue }
        if (url.length < 4000) continue // not drawn yet
        cv.dataset.rrSwapped = '1'
        const img = document.createElement('img')
        img.src = url
        const cs = getComputedStyle(cv)
        img.style.cssText = `display:${cs.display === 'inline' ? 'inline-block' : cs.display};width:${cs.width};height:${cs.height};${cv.style.cssText}`
        img.className = cv.className
        cv.style.display = 'none'
        cv.after(img)
      }
    }, 250)
  })
}

// ---- Recorded 2 Dec 2026 from DesignConfigurator 2107ded (GChainey/rfi-source-links, the newest design:
// Caseload, case pages v5, RFI issues that link to their source, chat answers that cite theirs). Run it
// from ~/conductor/repos/DesignConfigurator-worktrees/rfi-source:
//   PORT=55191 node server/index.js  &  API_PORT=55191 npx vite --port 55190 --strictPort

// The hero: the Caseload, into a case, down its assessment
if (!which || which === 'rfp/overview-v5') await record('rfp/overview-v5', async (r) => {
  const { page } = r
  await r.goto('/select-tenancy')
  await page.getByText('Cumberland Council', { exact: true }).first().click()
  await page.getByRole('heading', { name: 'Future State' }).click()
  await page.getByRole('heading', { name: 'Daisy Assess' }).click()
  await page.getByRole('table').first().waitFor()
  await page.waitForTimeout(600)
  await r.start()
  await r.wait(1600)
  await r.click(page.getByText('45 Pitt Street, Merrylands NSW 2160').first(), { after: 2000, duration: GLIDE })
  await r.moveTo({ x: 760, y: 620 }, { duration: GLIDE })
  await r.scroll(360, { duration: 900 })
  await r.wait(1600)
  await r.scroll(-360, { duration: 700 })
  await r.click(page.getByRole('button', { name: 'Request for information' }), { after: 2600, duration: GLIDE })
  await r.moveTo({ x: 640, y: 560 }, { duration: GLIDE })
  await r.scroll(300, { duration: 900 })
  await r.wait(1600)
}, { viewport: VIEWPORT, setup: setupWith(true) })

// People could use it: an issue raised on a document is ticked into the letter, and the icon on its title
// opens where it was raised (a new tab in the app; here the same tab, the load cut)
if (!which || which === 'rfp/rfi-source') await record('rfp/rfi-source', async (r) => {
  const { page } = r
  await r.goto('/demos/rfi?scenario=merrylands')
  await page.getByRole('button', { name: 'Request for information' }).click()
  const dlg = page.getByRole('dialog')
  await dlg.getByRole('checkbox').first().waitFor()
  await dlg.getByRole('checkbox').first().click() // start with the survey issue out of the letter
  const open = dlg.locator('a[aria-label^="Open Site Survey Plan"]').first()
  const href = await open.getAttribute('href')
  // The click shows; the new tab is opened in this one instead
  await open.evaluate((a) => a.addEventListener('click', (e) => e.preventDefault()))
  await page.waitForTimeout(600)
  await r.start()
  await r.wait(1200)
  await r.click(dlg.getByRole('checkbox').first(), { after: 1800, duration: GLIDE })
  await r.click(open, { after: 500, duration: GLIDE })
  await r.cut(async () => {
    await page.goto(new URL(href, page.url()).href)
    await page.getByText('Comment · page 1').first().waitFor()
    await page.waitForTimeout(1200)
  })
  await r.wait(1600)
  await r.moveTo({ x: 900, y: 420 }, { duration: 600 })
  await r.wait(3200)
  await r.moveTo({ x: 904, y: 424 }, { duration: 300 }) // the clip lasts until its last event: hold the page
}, { viewport: VIEWPORT, setup: setupPdf })

// The case chat: an answer that says where it came from, and the cited page one click away
if (!which || which === 'rfp/chat-sources') await record('rfp/chat-sources', async (r) => {
  const { page } = r
  await r.goto('/demos/rfi?scenario=merrylands')
  await page.getByRole('button', { name: 'Properties', exact: true }).click()
  await page.getByRole('tab', { name: 'Chat' }).click()
  await page.waitForTimeout(600)
  await r.start()
  await r.wait(1000)
  await r.click(page.getByText('Is the rear setback variation acceptable?').first(), { after: 5200, duration: GLIDE })
  await r.click(page.getByRole('button', { name: 'View', exact: true }).first(), { after: 3600, duration: GLIDE })
  await r.moveTo({ x: 560, y: 520 }, { duration: GLIDE })
  await r.wait(1800)
}, { viewport: VIEWPORT, setup: setupPdf })

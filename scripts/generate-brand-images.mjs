// Renders the Open Graph image and app icons from the emblem SVG.
// Run: node scripts/generate-brand-images.mjs   (requires `npx playwright install chromium`)
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { chromium } from 'playwright'

const root = resolve(import.meta.dirname, '..')
const emblem = readFileSync(resolve(root, 'public/brand/soria-tech-emblem.svg'), 'utf8')
const font = (p) =>
  `data:font/woff2;base64,${readFileSync(resolve(root, 'node_modules', p)).toString('base64')}`
const grotesk = font(
  '@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2',
)
const inter = font('@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')

const fontFaces = `
  @font-face { font-family: 'SG'; src: url(${grotesk}) format('woff2'); font-weight: 300 700; }
  @font-face { font-family: 'IN'; src: url(${inter}) format('woff2'); font-weight: 100 900; }`

const og = `<!doctype html><html><head><style>${fontFaces}
  body { margin:0; width:1200px; height:630px; background:#080F1E; color:#F8FAFC; font-family:'IN'; overflow:hidden; position:relative }
  .grid { position:absolute; inset:0; background-image:linear-gradient(to right, rgb(36 50 69/.45) 1px, transparent 1px),linear-gradient(to bottom, rgb(36 50 69/.45) 1px, transparent 1px); background-size:60px 60px; mask-image:radial-gradient(ellipse 80% 80% at 75% 50%, #000 20%, transparent 75%) }
  .glow { position:absolute; right:110px; top:130px; width:380px; height:380px; border-radius:50%; background:rgb(66 232 213/.16); filter:blur(80px) }
  .emblem { position:absolute; right:150px; top:125px; height:380px }
  .emblem svg { height:100%; width:auto; filter:drop-shadow(0 0 30px rgb(66 232 213/.45)) }
  .copy { position:absolute; left:80px; top:0; bottom:0; display:flex; flex-direction:column; justify-content:center; width:640px }
  .brand { font-family:'SG'; font-weight:600; font-size:30px; letter-spacing:-.01em }
  .brand span { color:#42E8D5 }
  h1 { font-family:'SG'; font-weight:600; font-size:70px; line-height:1.02; letter-spacing:-.035em; margin:34px 0 0 }
  h1 span { color:#42E8D5; display:block }
  p { font-size:24px; color:#94A3B8; margin:28px 0 0; line-height:1.45 }
</style></head><body>
  <div class="grid"></div><div class="glow"></div>
  <div class="emblem">${emblem}</div>
  <div class="copy">
    <div class="brand">Soria<span> Tech</span></div>
    <h1>Intelligent technology.<span>Real business impact.</span></h1>
    <p>Software engineering, artificial intelligence and intelligent automation. New Zealand.</p>
  </div>
</body></html>`

const icon = (
  size,
) => `<!doctype html><html><body style="margin:0;width:${size}px;height:${size}px;background:#080F1E;display:flex;align-items:center;justify-content:center">
  <div style="height:${Math.round(size * 0.62)}px">${emblem.replace('<svg ', '<svg style="height:100%;width:auto" ')}</div></body></html>`

const browser = await chromium.launch()
async function render(html, width, height, out) {
  const page = await browser.newPage({ viewport: { width, height } })
  await page.setContent(html, { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: resolve(root, out) })
  await page.close()
  console.log('wrote', out)
}

await render(og, 1200, 630, 'public/images/og-image.png')
await render(icon(180), 180, 180, 'public/icons/apple-touch-icon.png')
await render(icon(192), 192, 192, 'public/icons/icon-192.png')
await render(icon(512), 512, 512, 'public/icons/icon-512.png')
await browser.close()

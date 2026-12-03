# Architecture

## Stack

React 19 · TypeScript 6 (strict) · Vite 8 · Tailwind CSS 4 · Motion for React ·
React Router 8 · Lucide icons · Vitest + Testing Library · Playwright + axe ·
ESLint 9 · Prettier. Fonts (Space Grotesk, Inter) are self-hosted via Fontsource.

Versions chosen for compatibility: TypeScript is pinned to 6.0 because
typescript-eslint does not yet support TypeScript 7, and ESLint is pinned to 9
because `eslint-plugin-jsx-a11y` does not yet support ESLint 10.

## Folder structure

```text
api/contact.ts              Server function for enquiries (Vercel), inactive until configured
public/                     Static assets: brand/, icons/, images/, robots.txt, sitemap.xml, manifest
scripts/                    Brand image generator
src/
  app/                      App root, router (lazy routes), route preloading
  components/
    brand/                  Emblem (vector trace of the supplied logo) and Logo
    layout/                 RootLayout, Header, Footer, PageHero, ContactCta, SkipLink
    motion/                 Shared variants, Reveal, TextReveal, async motion features
    navigation/             DesktopNav (animated indicator), MobileMenu
    seo/                    Seo (per-page title/meta/canonical/OG/JSON-LD)
    ui/                     Button, Badge, Accordion, SectionHeading
    canvas/                 NetworkField and ParticleWave background canvases
    visuals/                Bespoke animated service diagrams (one per service)
  config/site.ts            Single source of business information
  content/                  Typed business content + Markdown articles
  features/<page>/          One folder per page, with page-specific components
    home/workspace/         Hero "AI workspace": node graph, tool rail, minimap, telemetry
    home/studio/            Workflow Studio interactive demo
  hooks/                    Small reusable hooks (stepper, scripted runs, off-screen pause…)
  lib/                      Pure logic: validation, contact submission, markdown, SEO helpers
  pages/                    404 and route error screens
  styles/                   tokens.css (design tokens) and index.css (Tailwind + base)
tests/unit, tests/e2e       Vitest and Playwright suites
```

## Key decisions

**Design tokens.** `src/styles/tokens.css` holds every colour, type size,
spacing step, radius, shadow and motion timing as CSS custom properties.
`index.css` maps them onto Tailwind (`bg-bg`, `text-fg-2`, `border-line`,
`text-accent`…), so components never hard-code brand values.

**Content separate from components.** All business content is typed data in
`src/content` and `src/config`, so copy can change without touching layout.
Contact details that are not confirmed are `null` and are simply not rendered.

**Routing and code splitting.** Every page is a lazy route
(`src/app/routes.ts`). Desktop navigation preloads a page on hover or focus.
Page transitions are enter-only: exit animations were removed after testing
showed they could stall navigation while a lazy page was loading.

**Motion system.** `LazyMotion` with the `m` component keeps the initial
bundle small; animation features load asynchronously. Shared timing lives in
`components/motion/variants.ts`. `MotionConfig reducedMotion="user"` plus a
global CSS rule honour `prefers-reduced-motion`. Every looping animation
pauses when off-screen (IntersectionObserver / `useInView`) or when the tab
is hidden.

**Hero (reference 02).** An interactive "AI workspace" built from real
components, not images (`features/home/workspace`). It draws a node graph in a
fixed 860 × 520 design space, scaled to the column with ResizeObserver:

- HTML node cards, SVG bezier edges with label pills and SMIL data pulses.
- Two switchable datasets: Automation Flow and System Architecture.
- A tool rail (select, pan, grid, labels, flow, zoom, lock) and a minimap.
- A right-hand telemetry panel, labelled "Simulated", that only uses numbers
  derived from the diagram.
- Engines row, mouse-depth parallax, and the `NetworkField` and
  `ParticleWave` canvases (`components/canvas`, driven by `useCanvasLoop`).

The tool rail, graph and telemetry mount only on large screens
(`useMediaQuery`). Phones get the title, the view toggle and a vertical node
list. The h1 is not faded in, so it does not delay LCP.

**Workflow Studio (reference 01).** `features/home/studio` is an app-window
demonstration of an automation:

- A searchable palette: triggers, AI models, tools and actions, colour-coded
  mint, violet, amber and coral, with generic model names only.
- A canvas of numbered nodes.
- An inspector with working sliders and tool switches.
- A scripted Test Run.

Deploy and Save only say "demo only". It is labelled scripted, not live, and
not a client project.

**Service visualisations.** Each service has its own animated SVG diagram
(`components/visuals`):

- architecture assembling;
- a knowledge network;
- an automation pipeline;
- a strategy map;
- a transformation roadmap;
- an integration hub.

They are reused on the home services showcase, the Services page and the
service detail pages. There are six services. The original four slugs are
kept so URLs stay stable, under the new titles.

**Simulations.** The Solutions page includes a scripted, clearly labelled
document-processing simulation. Like the Workflow Studio, it does not call
any AI service and says so on screen.

**SEO.** React 19 hoists per-page `<title>`, `<meta>` and `<link>` tags
rendered by `<Seo>`. `index.html` carries fallback metadata (removed at
start-up to avoid duplicates). JSON-LD is rendered as text content, never via
innerHTML.

**Security.** No secrets in the frontend (only `VITE_*` public values).
Markdown is rendered to React elements only, with a URL allow-list. The
contact server function validates with the same rules as the browser,
checks origin, limits body size, rate-limits and uses a honeypot. Security
headers and CSP are configured in `vercel.json`.

**Contact honesty.** Without `VITE_CONTACT_ENDPOINT` the form never claims a
message was sent: it says the enquiry was not sent and keeps the details.

## Prerendering

Pages are client-rendered with complete per-page metadata. Google renders
JavaScript, so this is sufficient for launch. If other crawlers or link
previews need fully rendered HTML, add build-time prerendering (for example
`vite-plugin-ssr`/Vike or a Playwright snapshot step) as a follow-up.

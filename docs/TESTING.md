# Testing report

Last run: 3 December 2026, macOS, Node 26.8.1, Chromium (Playwright 1.65).
Every result below was actually executed.

## Automated checks

| Check                                | Command             | Result                                                |
| ------------------------------------ | ------------------- | ----------------------------------------------------- |
| TypeScript (strict)                  | `npm run typecheck` | Pass, 0 errors                                        |
| ESLint (incl. jsx-a11y, React Hooks) | `npm run lint`      | Pass, 0 errors, 0 warnings                            |
| Unit and component tests             | `npm test`          | **26 / 26 passed** (6 files)                          |
| End-to-end tests                     | `npm run test:e2e`  | **40 passed, 2 skipped** (desktop + Pixel 7 projects) |
| Production build                     | `npm run build`     | Pass                                                  |
| Dependency audit                     | `npm audit`         | 0 vulnerabilities                                     |

The 2 skips are by design: the desktop-navigation test only runs in the
desktop project and the mobile-menu test only in the mobile project.

### Unit coverage

Validation rules, honeypot, contact submission states (not configured, sent,
rate limited, server error, offline), safe Markdown rendering (no raw HTML,
unsafe link protocols dropped), frontmatter parsing, accordion behaviour and
keyboard use, contact form (accessible errors, focus management, genuine
success only, honest "not sent" state), and content integrity (no results
claimed for demonstrations).

### End-to-end coverage

All 10 main routes: one h1, title, description, canonical URL, no console
errors and **zero axe violations (WCAG 2.0/2.1/2.2 A and AA)** at desktop and
mobile sizes. Also: 404 handling (unknown routes and slugs), robots/sitemap/OG
image, skip link, desktop navigation with focus moved to the new heading,
browser back, mobile menu (open, navigate, Escape), hero calls to action,
hero workspace view toggle and zoom, services showcase tabs and keyboard arrows, Workflow Studio node selection, Test Run and demo-only Deploy, the document simulation end to end,
workflow visualiser tabs, contact form validation and honest not-sent state,
reduced motion, and no horizontal overflow at 375, 390, 768, 1024, 1440 and
1920 px.

## Lighthouse (production build, local preview)

| Page                           | Performance | Accessibility | Best Practices | SEO |
| ------------------------------ | ----------- | ------------- | -------------- | --- |
| Home (mobile)                  | 90          | 100           | 100            | 100 |
| Solutions (mobile)             | 91          | 100           | 100            | 100 |
| About (mobile)                 | 90          | 100           | 100            | 100 |
| Services (mobile, earlier run) | 93          | 100           | 100            | 100 |
| Home (desktop)                 | 100         | 99*           | 100            | 100 |

Mobile uses Lighthouse's simulated slow 4G. CLS 0 and TBT 0 ms on all pages;
mobile LCP is about 2.7–3.2 s. *The desktop 99 was a heading-order issue,
fixed before the final mobile runs (which score 100).

Local preview has no CDN, compression tuning or HTTP/2 push; production on
Vercel should score similarly or better. Scores vary by a few points between
runs.

## Visual QA

Screenshots were reviewed at 375, 390, 768 and 1440 px, including the open
mobile menu, the hero scene, services showcase, both simulations mid-run,
service detail visuals and the workflow visualiser. Issues found and fixed
during QA:

- Duplicate title/description tags (static fallback plus page tags)
- Mobile menu collapsed by the header's backdrop filter
- Navigation could stall when clicked immediately after landing (exit animation race)
- Footer layout shift as lazy pages loaded (CLS 0.22 → 0)
- Low-contrast idle states in the simulations
- Strategy diagram labels overflowing on small phones
- Stray focus ring on the hero heading after load

## Limitations

- Tested in Chromium only. Safari and Firefox have not been tested
  (the code avoids engine-specific APIs, with a fallback for
  `requestIdleCallback` in Safari).
- Screen reader testing was automated (axe, roles and names) and has not
  been done manually with VoiceOver or NVDA.
- The live contact flow (`api/contact.ts` → email) has not been tested
  because no email provider is configured. The browser side of the success
  path is covered by unit tests.
- Lighthouse was run locally, not against a deployed site.

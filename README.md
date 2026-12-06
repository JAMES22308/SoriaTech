# Soria Tech: official website

The website for **Soria Tech**, an independent New Zealand technology business
(software engineering, artificial intelligence, intelligent automation and
technology consulting).

> Intelligent technology. Real business impact.

## Quick start

```bash
npm install
npx playwright install chromium   # once, for end-to-end tests and image scripts
npm run dev                        # http://localhost:5173
```

## Scripts

| Command                                  | What it does                                                              |
| ---------------------------------------- | ------------------------------------------------------------------------- |
| `npm run dev`                            | Development server with hot reload                                        |
| `npm run build`                          | Production build into `dist/`                                             |
| `npm run preview`                        | Serve the production build locally                                        |
| `npm run lint`                           | ESLint (React Hooks, jsx-a11y)                                            |
| `npm run format` / `format:check`        | Prettier (with Tailwind class sorting)                                    |
| `npm test`                               | Unit and component tests (Vitest + Testing Library)                       |
| `npm run test:e2e`                       | End-to-end and accessibility tests (Playwright + axe), desktop and mobile |
| `npm run check`                          | Lint, unit tests and build in one go                                      |
| `node scripts/generate-brand-images.mjs` | Regenerate the social image and app icons from the emblem                 |

## Where things live

| To change…                                                | Edit                                               |
| --------------------------------------------------------- | -------------------------------------------------- |
| Business details, contact info, founder bio, social links | `src/config/site.js`                               |
| Services, solutions, FAQ, process, values                 | `src/content/*.js`                                 |
| Our Work entries (demonstrations / case studies)          | `src/content/work.js`                              |
| Insights articles                                         | `src/content/insights/*.md`                        |
| Colours, type, spacing, motion timing                     | `src/styles/tokens.css`                            |
| Logo                                                      | `src/components/brand/Emblem.jsx`, `public/brand/` |

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Testing report](docs/TESTING.md)
- [Deployment guide](docs/DEPLOYMENT.md)
- [Launch checklist and outstanding information](docs/LAUNCH-CHECKLIST.md)
- [Implementation progress](docs/PROGRESS.md)

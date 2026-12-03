# Implementation progress

| Phase                                           | Status  | Notes                                                                                                              |
| ----------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------ |
| 1. Workspace inspection and planning            | ✅ Done | New project in `~/Documents/soria-tech`; brand emblem found in Downloads and preserved in `public/brand/`          |
| 2. Scaffolding and dependencies                 | ✅ Done | Vite React TS; TS 6 and ESLint 9 pinned for plugin compatibility                                                   |
| 3. Brand identity and design system             | ✅ Done | Token system, emblem vector trace, favicon, icons, OG image                                                        |
| 4. Navigation, layout, animation infrastructure | ✅ Done | Animated nav indicator, mobile menu, page transitions, LazyMotion                                                  |
| 5. Home page and hero                           | ✅ Done | Canvas 3D hero, services showcase with bespoke visuals, interactive simulations                                    |
| 6. Remaining pages                              | ✅ Done | About, Services (+ detail), Solutions (+ workflow visualiser), Work (+ detail), Insights (+ article), Privacy, 404 |
| 7. Contact, SEO, accessibility                  | ✅ Done | Honest contact states, server function prepared, per-page SEO, JSON-LD, sitemap, robots                            |
| 8. Testing, performance, visual QA              | ✅ Done | See `TESTING.md`                                                                                                   |
| 9. Documentation and readiness review           | ✅ Done | README, architecture, deployment, launch checklist                                                                 |

## Creative direction update (round 2)

Applied the additional creative brief:

- Replaced the 2D hero lattice with a 3D canvas scene (network sphere, isometric frame, data pulses, depth particles, pointer response)
- Bespoke animated visual for each service (architecture, AI network, automation pipeline, strategy map)
- Interactive technology showcase with two labelled simulations
- Word-by-word masked headline reveals instead of plain fades
- Performance kept in budget: scene lazy-loaded after first paint, animation features split into an async chunk, loops pause off-screen

## Reference-fidelity revision (round 3)

Rebuilt the home page to closely follow the two supplied reference designs,
using original components and Soria Tech content.

- **Hero (ref 02):** interactive AI-workspace canvas:
  - tool rail;
  - scaled node graph with two views;
  - minimap;
  - simulated telemetry panel;
  - engines row;
  - starfield and particle-wave canvases;
  - mouse parallax.
- **Workflow Studio (ref 01):**
  - app window with palette, canvas and inspector;
  - scripted Test Run;
  - demo-only Deploy and Save;
  - stack row with colour swatches.
- **Header:** centred links with a glowing active underline, and a glowing
  solid call to action.
- **Six core services.** Two are new: Digital Transformation and System
  Integration, each with its own content and animated visual. The original
  four were renamed.
- **Document simulation** moved to Solutions. The agent simulation and the
  old 3D sphere hero were removed.
- **Visual QA:** screenshots at 1440 and 390, compared against both
  references.
- **Lighthouse:**
  - Desktop: 100 in every category.
  - Mobile: performance 89; accessibility, best practices and SEO 100.

## Fewer words, more motion (round 4)

The home page is now: Hero → Services grid → Workflow Studio → Process
pipeline → Principles → call to action.

- **Services grid:** six colour-coded node cards, each with a one-line
  description and a live mini-flow.
- **Process:** a five-step pipeline with a moving progress pulse.
- **Principles:** four panels with live micro-visuals.
- **Call to action:** an app-window panel over the network canvas.
- **Removed from home:** Intro, Problems, Capabilities and Philosophy. The FAQ
  moved to the Contact page.
- **Shared styling:** section headings use mono "/ LABEL" eyebrows and larger
  display titles. Page heroes have the live network background. Copy is
  shortened throughout.

## Assumptions

- No real clients, testimonials, statistics or articles exist yet, so none are shown
- Founder name taken from the owner's existing portfolio; bio kept to verifiable statements
- New Zealand English throughout
- Domain `soriatech.co.nz` used as a placeholder until confirmed

# Launch checklist

## Outstanding business information (owner to supply or confirm)

Placeholders are deliberately hidden or clearly marked until confirmed.

- [ ] **Domain**: confirm `soriatech.co.nz` (or other) and update `VITE_SITE_URL`, robots.txt and sitemap.xml
- [ ] **Public email address**: `site.email` in `src/config/site.js` (currently hidden)
- [ ] **Phone number** (optional): `site.phone`
- [ ] **Legal / trading name and NZBN**: `site.legalName`, `site.nzbn` (shown in the footer when set)
- [ ] **Social profiles**: `site.social` (e.g. LinkedIn), only once live
- [ ] **Founder bio and photo**: `site.founder` (bio kept factual; add a headshot under `public/images/`)
- [ ] **Response-time promise**: the contact page says "within two business days"; confirm or change
- [ ] **Vision statement**: confirm the wording in `site.vision`
- [ ] **Official vector logo**: the emblem is a precise trace of the supplied PNG; swap in the official SVG if one exists
- [ ] **Budget ranges** on the contact form: confirm they suit your pricing

## Legal

- [ ] Review the **privacy policy** (`/privacy`) with a legal adviser; complete the bracketed items (hosting provider, email provider, retention period, privacy contact)
- [ ] Consider terms of use if you publish downloadable resources or take payments later

## Technical

- [ ] Configure email delivery and `VITE_CONTACT_ENDPOINT`, then send a real test enquiry
- [ ] Upgrade rate limiting to a shared store; consider Turnstile
- [ ] Connect the domain and confirm HTTPS
- [ ] Run Lighthouse against the live URL
- [ ] Test in Safari (macOS and iOS) and Firefox
- [ ] Manual screen reader pass (VoiceOver, NVDA)
- [ ] Submit the sitemap in Google Search Console
- [ ] Check the social preview (LinkedIn Post Inspector, Facebook Sharing Debugger)
- [ ] Decide on analytics: none is installed. If added, choose a privacy-friendly option and update the CSP and privacy policy

## Content

- [ ] Publish the first Insights article(s) (`src/content/insights/`, set `draft: false`)
- [ ] Replace demonstrations with approved client case studies as they become available (`isClientWork: true`, with verified results only)

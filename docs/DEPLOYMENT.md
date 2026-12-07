# Deployment guide

Nothing has been deployed, purchased or registered. These steps are for the
owner to carry out when ready.

## Vercel (recommended)

1. Push the repository to GitHub (or GitLab or Bitbucket).
2. In Vercel: **Add New → Project**, import the repository.
   Vercel detects Vite. `vercel.json` already sets the build command, output
   directory, SPA rewrites, security headers and asset caching.
3. Add environment variables (Project → Settings → Environment Variables):

   | Name                      | Scope      | Value                                                            |
   | ------------------------- | ---------- | ---------------------------------------------------------------- |
   | `VITE_SITE_URL`           | All        | `https://www.soriatech.co.nz` (your confirmed domain)            |
   | `VITE_CONTACT_ENDPOINT`   | All        | `/api/contact` once email is set up, otherwise leave empty       |
   | `RESEND_API_KEY`          | Production | From resend.com (server only)                                    |
   | `CONTACT_FROM_EMAIL`      | Production | e.g. `Soria Tech Website <website@yourdomain>` (verified sender) |
   | `CONTACT_TO_EMAIL`        | Production | Inbox that receives enquiries                                    |
   | `CONTACT_ALLOWED_ORIGINS` | Production | `https://www.soriatech.co.nz`                                    |

4. Deploy, then run through `docs/LAUNCH-CHECKLIST.md`.

## Custom domain

1. Vercel → Project → Settings → Domains → add `soriatech.co.nz` and `www.soriatech.co.nz`.
2. At your domain registrar, add the DNS records Vercel shows
   (usually an `A` record for the apex and a `CNAME` for `www`).
3. Choose the primary domain (www recommended) and redirect the other to it.
4. If the domain differs from `www.soriatech.co.nz`, update `VITE_SITE_URL`,
   `public/robots.txt` and `public/sitemap.xml`.

## Contact form

The form never pretends to send. To turn on real delivery:

1. Create a Resend account, verify your sending domain (it adds DNS records).
2. Set the server variables above and `VITE_CONTACT_ENDPOINT=/api/contact`.
3. Redeploy, submit a test enquiry and confirm it arrives.
4. Recommended: replace the in-memory rate limit in `api/contact.js` with a
   shared store (for example Upstash Redis), and consider adding Cloudflare
   Turnstile. The form already has a honeypot field.

Another provider (Postmark, SES, a CRM webhook) only needs the `fetch` call
in `api/contact.js` changed.

## Chat assistant

The chat button (bottom right of every page) answers visitor questions with
Claude and links them to the right page. It runs as the Vercel Function
`api/chat.js`.

1. Create an API key in the Claude Console (console.anthropic.com).
2. In Vercel, add the server-only environment variables:
   - `ANTHROPIC_API_KEY`: the key (never prefix it with `VITE_`)
   - `CHAT_ALLOWED_ORIGINS`: e.g. `https://www.soriatech.co.nz` (falls back to
     `CONTACT_ALLOWED_ORIGINS`)
3. Redeploy.

Until the key is set, `/api/chat` returns 503 and the widget works as an
offline "page finder" that matches questions to pages by keyword.

**What it knows.** The assistant answers only from the site's own content.
`npm run chat:knowledge` builds `api/_lib/chat-knowledge.js` from
`src/content` and `src/config/site.js`; it runs automatically before
`npm run dev` and `npm run build`. Commit the regenerated file after editing
content.

**Local development.** Put `ANTHROPIC_API_KEY=...` in `.env.local` (git-ignored)
and run `npm run dev`; the dev server runs the functions in `/api` itself.

**Cost and limits.** It uses `claude-opus-5-5` at low effort, keeps the last
12 messages of a conversation, and allows 30 requests per IP every 10 minutes
(in memory, per instance). Set a monthly spend limit for the key in the Claude
Console. If Claude declines a request, the API automatically retries it on a
fallback model (`fallbacks: "default"`).

## Other static hosts

`npm run build` produces a static site in `dist/`. Any host works if it
rewrites unknown paths to `/index.html` (SPA fallback) and serves the
security headers in `vercel.json`. The contact function would need
porting to the host's serverless format.

## Security headers

Configured in `vercel.json`: HSTS, `X-Content-Type-Options`,
`X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` and a
Content Security Policy that allows only same-origin scripts, fonts, images
and connections. If you add analytics or third-party embeds later, update
the CSP and the privacy policy.

## Keeping the sitemap current

`public/sitemap.xml` lists every public URL. Update it when adding services,
work items or articles.

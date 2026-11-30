# FWXplus Website — Architecture (Step 1)

Repo: `FWXplus-Website` · Status: **awaiting approval**

## 1. Stack decision

| Area | Choice | Why |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript | SEO, performance, one codebase for pages and the contact endpoint |
| Styling | Tailwind CSS | Design tokens from Brand Guidelines in one config |
| Fonts | Montserrat (headings), Inter (body) via `next/font` | Self-hosted, no layout shift |
| Content | Typed TS files for ventures; Markdown for Insights | No CMS needed in v1 (PRD 6.6) |
| Contact | `app/api/contact/route.ts` + Resend + Zod | Server-side validation; key never in browser |
| Spam control | Honeypot field + per-IP rate limit | No third-party script needed |
| Analytics | Privacy-friendly, added later (Vercel Analytics) | Step 6 |
| Hosting | GitHub → Vercel | As agreed |

Extra dependencies are limited to `zod` and `resend`. No database, login or payments (PRD section 19).

## 2. Repo structure

```
FWXplus-Website/
├── public/
│   ├── brand/        logo, mark, favicon, social images
│   └── images/       founder photo, venture visuals
├── src/
│   ├── app/          routes: /, /about, /capabilities, /ventures, /ventures/[slug],
│   │                 /method, /insights, /insights/[slug], /contact,
│   │                 /privacy, /terms, /cookies, not-found, api/contact
│   ├── components/   layout, ui, sections
│   ├── content/      ventures.ts, company.ts, insights/*.md
│   ├── lib/          validation, rate-limit, markdown helpers
│   ├── config/       site.ts (name, tagline, nav, contact)
│   └── types/
├── docs/             ARCHITECTURE.md and later specs
├── tests/
├── .env.example
├── AGENTS.md
└── README.md
```

## 3. Icons and logos

- Favicon: `src/app/icon.svg` (modern browsers) and `src/app/favicon.ico` (16/32/48).
- Apple icon: `src/app/apple-icon.png` (180 px).
- Navbar and footer use the full logo (light/dark SVG); small spaces use the compact FWX+ mark.
- I pick whichever icon size suits each place, as you asked.

## 4. Environment variables (`.env.example`)

```
RESEND_API_KEY=            # server only, set in Vercel
CONTACT_TO_EMAIL=fwxplus@gmail.com
CONTACT_FROM_EMAIL=        # sender address verified in Resend
NEXT_PUBLIC_SITE_URL=      # production domain once chosen
```

## 5. Ventures data (`src/content/ventures.ts`)

All entries use relationship **Owned by FWXplus**, as you confirmed.

| Venture | Status | Link |
|---|---|---|
| Kampora | In Development | none yet |
| NurseDose GH | Beta | none yet |
| COP GCC Connect | Beta | https://cop-gcc-connect.cc.cd |
| FWXshortcuts | Live | https://fwxshortcuts.xyz.ci |
| Halakha | Live | https://ikesons54.github.io/Halakha/ |

Akorva is excluded from the site.

## 6. Build order

1. Architecture (this file)
2. Config, Tailwind tokens, layout shell (nav, footer)
3. Homepage
4. About, Capabilities, Ventures, Method
5. Insights and Contact (with email delivery)
6. Legal pages, SEO, accessibility pass, deploy

Rules carried from the PRD and Brand Guidelines: no invented history, stats, partners or testimonials; status labels must match reality; social links omitted until accounts are supplied.

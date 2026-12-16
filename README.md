# Malaysia Student Journey

A free, interactive, mobile-first guide that helps international students understand the Malaysia student visa journey — from choosing a university to Student Pass endorsement — in **English, Urdu (اردو, RTL) and Roman Urdu**.

Live domain (planned): <https://malaysia-student.ghulam-mustafa.com>

## What it includes

- **8-step journey** — Choose → Apply → Offer → EMGS → eVAL → SEV → Fly → Student Pass, with tappable detail, common mistakes and official links
- **“Where am I?” wizard** — a few questions, one exact next step
- **Document checklist** — ticks and progress saved on the student's own device
- **Intake timeline calculator** — plan backwards from the intake date
- **8-question quiz** — with explanations, saved answers and best score
- **Good-to-know cards + FAQ** — part-time work warning, MIS scholarship, scam safety, arrival, renewal, bank/housing
- **Pakistan departure + Life in Malaysia** — FIA airport-clearance warning, CV/experience letters, housing platforms, essential apps, packing/weather, Maybank example, costs/personal bond and Europe further-study jurisdiction note
- **Official links vault** — EMGS, eVISA, MDAC, Immigration Malaysia, MIS (`.gov.my` only)
- WhatsApp share button and a “report a mistake” mailto link

No backend, no database, no login, no forms, no ads, no lead generation. Language and progress persist in `localStorage` only; nothing personal leaves the device.

## Tech

- Next.js (App Router) + TypeScript + React
- Hand-written CSS (no UI framework) — premium dark navy `#0a101d` + soft gold `#c9a86a`
- Fonts via `next/font`: Playfair Display, Manrope, Noto Nastaliq Urdu
- Content separated from components in `src/lib/`

## Project structure

```
src/
  app/
    layout.tsx          # metadata, fonts, Open Graph / Twitter
    page.tsx            # home page
    globals.css         # all styling, responsive + RTL + reduced motion
    icon.svg            # favicon
    opengraph-image.tsx # WhatsApp/social link preview image
    robots.ts
    sitemap.ts
  components/
    JourneyApp.tsx      # app shell, language + localStorage state, header/hero/footer
    Journey.tsx         # 8-stage journey + progress
    Wizard.tsx          # "Where am I?" wizard
    ChecklistTimeline.tsx
    QuizInfo.tsx        # quiz, good-to-know, FAQ, official links
  lib/
    content.ts          # locales, UI strings, official links, journey stages
    content-more.ts     # wizard, checklist, timeline, quiz, info cards, FAQ
```

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Checks:

```bash
npm run lint
npm run typecheck
npm run build
npm run start      # serve the production build
```

Requires Node.js 20.9+.

## Deploy (Vercel)

1. Push this repo to GitHub.
2. In Vercel, **Add New → Project** and import the repository. Framework preset: **Next.js** (auto-detected). No environment variables are needed.
3. Deploy, then add the custom domain `malaysia-student.ghulam-mustafa.com` under **Project → Settings → Domains** and create the DNS record Vercel shows (typically a `CNAME` to `cname.vercel-dns.com`) at the domain registrar.
4. If the final domain differs, update `SITE_URL` in `src/lib/content.ts` (used for canonical URL, Open Graph, robots and sitemap) and redeploy.

## Content maintenance — read before editing facts

- **Last checked: 16 Dec 2026.** Immigration rules change. Re-verify against EMGS / Immigration Malaysia official pages every few months or whenever a rule changes, then update the “last checked” strings in `src/lib/content.ts` (`LAST_CHECKED`, hero eyebrow, footer) and `lastModified` in `src/app/sitemap.ts`.
- Every rule should keep its official `.gov.my` link. Never invent fees, deadlines or guarantees — where figures vary (fees, personal bond), say so and point to the institution/EMGS.
- Keep wording simple and original. Do not copy text from any third-party guide/PDF.
- Technical terms stay in English in all three languages: EMGS, eVAL, SEV, VDR, MDAC, i-Kad, Student Pass, CGPA.
- When adding a string, add it in all three locales (`en`, `ur`, `roman`) — TypeScript enforces this via the `Localized<T>` type.
- Urdu must remain RTL with generous line-height (Nastaliq). Test at 360px and 390px widths after layout changes.

## Credits

Built by **Ghulam Mustafa** as a free community project.
Original guide: **Syed Faizan Haider**.

Not affiliated with EMGS or Immigration Malaysia. General information only — not immigration advice. Always confirm with your institution and official sources.

No license has been chosen yet; all rights reserved by default until one is added.

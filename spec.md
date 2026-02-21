# PROJECT SPEC — Illustrator Website (Bilingual EN/PT)

## Goal
Build a fast, accessible, bilingual (EN/PT-BR) website for a young autistic illustrator specialized in Warrior Cats fan art and other animal-saga media (e.g., Ginga).
Primary goals:
1) Sell (Ko-fi shop + commissions)
2) Promote social networks (Instagram primary)
3) Showcase portfolio with filters
Secondary goals:
- Collect commission requests cleanly
- Make it easy to update content without coding

## Locked decisions (2026-02-21)
- Root route `/` must redirect to `/pt`.
- Portfolio uses detail page (`/[slug]`) instead of modal (SEO/shareable links/accessibility).
- Tags in content use stable IDs (`warrior-cats`, `ginga`, `other-animals`, `sketch`, `finished`); UI labels are translated per locale.
- Commission/contact form supports both submit flows: `mailto` prefilled and `copy-to-clipboard` formatted message.
- Portfolio item required fields:
  - `slug`
  - `image`
  - `alt_en`
  - `alt_pt`
  - `tags`
  - `year`
  - `featured`
- Commission status is centralized in `/content/site.json` with enum: `open | closed | waitlist`.
- Accessibility baseline is mandatory:
  - visible focus states
  - keyboard navigation
  - semantic headings
  - language declared in HTML
  - AA contrast
  - accessible labels for language switcher
- Privacy default: avoid exposing personal email as plain text in Contact page; prioritize Instagram/Ko-fi and controlled contact flows.

## Tech
- Next.js (App Router) + TypeScript
- Tailwind CSS
- Content stored locally (JSON + optional MDX later)
- Images served via Next Image and optimized
- i18n: use route-based locale (/[locale]/...) with locales: "en" and "pt"
- No backend required. Contact/commission form must provide both options: `mailto` prefilled and copy-to-clipboard.

## Tone & UX constraints
- Clean, calm, predictable layout (avoid clutter).
- Art is the star: neutral backgrounds, generous whitespace.
- Avoid aggressive popups, autoplay audio/video, or distracting animations.
- Accessibility: keyboard navigation, focus states, alt text, proper headings, contrast.

## Pages
### 1. Home
Sections:
- Hero: name, short tagline, CTA buttons ("View Portfolio", "Commission Me")
- Commission status badge: Open/Closed
- Featured works grid (6–9 items)
- Links to socials (Instagram, Ko-fi, others)
- Mini “Shop/Ko-fi” section with CTA

### 2. Portfolio
- Filter by tags/categories:
  - `warrior-cats`
  - `ginga`
  - `other-animals`
  - `sketch`
  - `finished`
- Grid of artworks
- Artwork detail page (`/[slug]`):
  - title, year, tags, description (optional), link to original post (optional)

### 3. Commissions / Shop
Two tabs or sections:
- Commissions:
  - Pricing table (base prices)
  - What I do / won’t do
  - Process steps
  - Form: name, email, preferred contact (Instagram), description, references link
  - Submit = open mailto prefilled OR copy a formatted message to clipboard
- Shop:
  - Ko-fi embed/link + featured products list (links only)

### 4. About
- Short bio + longer bio
- Tools used
- “What I love drawing”
- Small FAQ link

### 5. Contact
- Social links
- Email optional and not required to be publicly visible
- Commission CTA
- Simple contact form (mailto/copy)

## Content to use (DO NOT INVENT)
Create a folder /content with JSON files and placeholder fields for me to fill:
- /content/site.json
- /content/socials.json
- /content/portfolio.json
- /content/commissions.json

Use placeholders like "TODO_" where content is missing.

### JSON shape constraints
- `/content/site.json` must include locale content + `commissionStatus`.
- `/content/portfolio.json` entries must follow required fields from "Locked decisions".
- `/content/commissions.json` must include:
  - pricing rows
  - can/wont lists
  - process steps
  - form template text (for mailto and copy)

## Components
- Header (logo/name + nav + language switcher EN/PT)
- Footer (socials + copyright)
- ArtworkCard
- TagFilter
- CommissionStatusBadge
- PricingTable
- CopyToClipboardButton
- Locale-aware Link component/helper

## Acceptance Criteria
- `npm run dev` starts successfully
- Works on mobile + desktop
- `/` redirects to `/pt`
- Locale routes: /en and /pt with consistent navigation
- Portfolio filters work and are locale-safe
- Portfolio detail routes work at `/[locale]/portfolio/[slug]`
- Images are optimized and responsive
- Lighthouse baseline: performance and accessibility are prioritized (no heavy libs)
- No lorem ipsum in final UI; use TODO placeholders clearly
- Contact pathways do not require backend and work with mailto/copy flow

## Deliverables
- Full codebase with clean folder structure
- README with instructions + where to edit content + how to add new artwork

## Implementation phases
### Phase 1 (MVP)
- Home
- Portfolio list + filters + detail page
- Commissions/Shop
- About
- Contact
- i18n routing (`/en`, `/pt`, root redirect)

### Phase 2
- FAQ expansion
- SEO/content refinements
- Lighthouse improvement pass

## folder structure

/app
  page.tsx                (redirect -> /pt)
  /[locale]
    layout.tsx
    page.tsx                (Home)
    /portfolio
      page.tsx
      /[slug]
        page.tsx            (opcional: detalhe)
    /commissions
      page.tsx
    /about
      page.tsx
    /contact
      page.tsx
/components
  Header.tsx
  Footer.tsx
  ArtworkCard.tsx
  TagFilter.tsx
  PricingTable.tsx
  CopyButton.tsx
/lib
  i18n.ts
  content.ts
  utils.ts
/content
  site.json
  socials.json
  portfolio.json
  commissions.json
/public
  /artworks   (imagens)
  /branding   (avatar/logo)
/styles (se precisar)

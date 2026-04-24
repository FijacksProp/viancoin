
# VIAN COIN — Premium Crypto Website

A dark, premium multi-page React + Vite site for VIAN COIN, with a logo-derived palette, animated particle-network background, and rich content sourced from the whitepaper.

## Design System

- **Theme**: Dark mode only, forced. Deep near-black canvas with a subtle radial glow.
- **Palette** (sampled from logo, refined for professionalism — final HSL values picked once I view the logo):
  - Background: deep midnight `~222 47% 5%`
  - Surface / cards: `~222 40% 8%` with hairline borders `~222 30% 18%`
  - Primary accent (logo-derived, e.g. crypto gold/amber): used for CTAs, highlights, gradients
  - Secondary accent: complementary cool tone for gradient sweeps
  - Muted text: `~215 20% 70%`
  - Gradients: `--gradient-primary`, `--gradient-hero`, `--gradient-card`; glow shadows `--shadow-glow`, `--shadow-elegant`
- **Fonts** (via Google Fonts in `index.html`):
  - Display / headings: **Space Grotesk** (premium, geometric, crypto-modern)
  - Body: **Inter**
  - Numeric / mono accents (tokenomics, contract address): **JetBrains Mono**
- **Animations** (added to `tailwind.config.ts` + `index.css`): `fade-in`, `fade-in-up`, `scale-in`, `float`, `glow-pulse`, `gradient-shift`, `marquee`, `shimmer`. Section reveals via IntersectionObserver hook.

## Background Animation

`ParticleNetwork.tsx` — fixed full-viewport canvas behind all content:
- ~80 nodes drifting with velocity, connecting lines when within threshold (opacity scales with distance)
- Mouse parallax attraction
- Colors pulled from CSS variables (primary accent + soft white)
- Respects `prefers-reduced-motion` (static dots fallback)
- DPR-aware, throttled with `requestAnimationFrame`, pauses when tab hidden

## Pages & Routing

React Router with these routes, all wrapped in a shared `SiteLayout` (sticky translucent navbar + footer + particle background):

```text
/              Home
/about         About / Vision & Mission
/tokenomics    Tokenomics & Tax System
/ecosystem     Ecosystem & Core Features
/roadmap       Roadmap
/security      Security & Audits
/whitepaper    Full Whitepaper (rendered)
/contact       Contact + Community
*              NotFound (restyled to match)
```

### Home (`/`)
- Hero: large logo with float + glow-pulse, headline "The Future of Decentralized Value", sub-copy, dual CTAs (Whitepaper / Join Community), animated stat strip (Total Supply, Buy Tax, Sell Tax, Network)
- Trust strip: "Built on BNB Chain (BEP-20)", auto-scrolling marquee of feature chips
- Feature grid (6 cards): Auto Liquidity, Buyback System, Anti-Whale, Anti-Bot, Staking, Multi-sig
- Tokenomics teaser: donut chart preview + link
- Roadmap teaser: 4 phase cards
- Closing CTA band

### About (`/about`)
- Vision & Mission split panels
- "Why VIAN" 4-pillar grid (Stability, Transparency, Sustainability, Utility)
- Tech stack callouts: BNB Smart Chain, Solidity, low gas

### Tokenomics (`/tokenomics`)
- Headline metrics (Supply, Symbol, Network, Decimals)
- Distribution: SVG donut chart (Liquidity 20, Burn 20, Team 10, Marketing 10, Development 20, Staking 20) + legend table
- Tax system: Buy 5% / Sell 7% with a breakdown grid (2% Liquidity, 2% Buyback, 2% Marketing, 1% Burn)
- Contract address placeholder card with copy button (TBA on launch)

### Ecosystem (`/ecosystem`)
- Hero strip
- 4 product cards: Staking Platform, Launchpad, Ecosystem Dev, Mobile App — each with status badge (Live / In Dev / Planned), description, feature bullets
- Core mechanics section: Auto Liquidity, Buyback, Anti-Whale, Anti-Bot — explained with diagrams (CSS-only)

### Roadmap (`/roadmap`)
- Vertical timeline, alternating sides on desktop, stacked on mobile
- Phases 1–4 with status pills, bullets from whitepaper, phase icons

### Security (`/security`)
- Audit (Planned), Ownership (Renounced / Multi-sig), Liquidity Lock — three premium cards
- Best-practices list, investor protections, FAQ accordion (5 Qs)

### Whitepaper (`/whitepaper`)
- Sticky table-of-contents sidebar, full WP rendered in typographic prose with section anchors
- "Download PDF" button (links to `/whitepaper.pdf` placeholder)

### Contact (`/contact`)
- Community grid: X/Twitter (https://x.com/vbfcrb), Telegram, Discord, Email — link cards with hover glow
- Simple contact form (name/email/message) — toast on submit (no backend)

## Shared Components

- `Navbar` — translucent blur, logo + links, "Buy VIAN" CTA, mobile sheet menu
- `Footer` — logo, quick links, socials, disclaimer ("Crypto investments carry risk…")
- `ParticleNetwork` — animated background
- `SectionHeading` — eyebrow + title + subtitle pattern
- `StatCard`, `FeatureCard`, `PhaseCard`, `DonutChart`, `Reveal` (IntersectionObserver wrapper)

## Assets

- Use uploaded logo at `src/assets/vian-logo.png` (imported, not in `public/`)
- `og-image.png` generated for social previews
- Update `index.html` `<title>`, meta description, OG/Twitter tags, canonical, JSON-LD Organization

## Technical Implementation

- Force dark mode by adding `class="dark"` to `<html>` in `index.html`
- Extend `tailwind.config.ts`: brand colors (`vian.gold`, `vian.deep`, etc.), font families, keyframes/animations, box-shadow tokens
- Update `src/index.css` with the new HSL tokens (light + dark), gradient/shadow CSS vars, prose tweaks for whitepaper, scrollbar styling, selection color
- Add routes in `src/App.tsx` above the catch-all
- Remove placeholder content in `src/pages/Index.tsx`
- All colors via semantic tokens — no hard-coded hex in components
- Lucide icons throughout
- Toast on contact submit + copy-to-clipboard actions

## Out of Scope (call out)

- No real wallet connect / on-chain reads (no contract yet)
- No backend — contact form is front-end only
- Whitepaper PDF download is a placeholder link until you provide the file
- X account couldn't be scraped (403); I'll link to it but won't pull live posts

After approval I'll implement all pages, components, animations, and theming in one pass.

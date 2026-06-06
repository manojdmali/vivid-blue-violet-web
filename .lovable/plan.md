## Legacy Management Services — Professional Website

A polished, corporate consultancy website with a distinctive **orange + deep blue + violet** palette. Editorial, trustworthy, modern — built for a banking & IT advisory firm.

### Design System
- **Palette**: Deep navy blue `#0B2545` (primary), vibrant orange `#FF6B1A` (accent/CTA), royal violet `#5B2A86` (secondary highlight), off-white `#FAF7F2` (background), ink `#0F172A` (text).
- **Typography**: Display — *Fraunces* (editorial serif for headings). Body — *Inter* (clean sans).
- **Motifs**: Subtle gradient meshes (blue→violet), orange underline accents, gold-thin dividers, soft shadows, rounded-xl cards.
- **Motion**: Restrained Framer Motion fade-up on section entry, hover lift on cards.

### Pages (TanStack Start routes)
1. **/** — Home: hero (firm tagline, dual CTA), expertise grid summary, leadership preview, why-choose strip, contact CTA.
2. **/about** — Profile, mission, commitment, conclusion.
3. **/services** — All 6 service pillars (Banking & Strategic, Compliance & Risk, Tech & Digital, M&A Due Diligence, Org Dev & HR, Financial Consultancy) as detailed cards.
4. **/leadership** — Mr. Dhananjay M. Patil + CA R. R. Pingle full bios.
5. **/contact** — Contact details, names/phones/emails, Pune location, simple form (non-functional, mailto).

### Components
- `SiteHeader` (sticky nav, logo wordmark, route links, contact CTA)
- `SiteFooter` (contact summary, copyright)
- `Hero`, `ServicePillar`, `LeaderCard`, `WhyChooseStrip`, `SectionHeading`

### Assets
- Generate 1 hero image (abstract banking/tech composition in brand colors).
- Generate 2 portrait-style abstract avatars for leadership (professional silhouettes since real photos unavailable).
- Wordmark logo built in CSS (no PDF logo extraction needed).

### Tech notes
- Tailwind v4 tokens in `src/styles.css` (oklch).
- Load Fraunces + Inter via `<link>` in `__root.tsx`.
- SEO: unique title/description per route; semantic HTML; single H1 per page.
- sitemap.xml + robots.txt.

Building now.
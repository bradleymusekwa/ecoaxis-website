# EcoAxis Compliance Group — Deployment Guide

## Project Overview

Production-ready corporate website for EcoAxis Compliance Group (Pty) Ltd — a South African industrial and environmental services company. Built with React + TypeScript + Tailwind CSS + Vite.

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS with custom eco-* color system
- **Routing**: React Router v7 (BrowserRouter)
- **Icons**: Lucide React
- **Fonts**: Barlow Condensed (display) + Inter (body) via Google Fonts
- **Form Backend**: FormSubmit.co (serverless, no API key required)

## Project Structure

```
├── public/
│   └── 1482.png              # Company logo
├── src/
│   ├── components/
│   │   ├── Nav.tsx           # Fixed navbar with mobile menu + dropdown
│   │   ├── Footer.tsx        # 4-column footer with CTA banner
│   │   ├── WhatsAppButton.tsx # Floating WhatsApp + mobile sticky CTA
│   │   ├── ScrollReveal.tsx   # IntersectionObserver animation wrapper
│   │   └── QuoteModal.tsx    # Quote request modal with FormSubmit.co
│   ├── pages/
│   │   ├── Home.tsx          # Homepage with hero, stats, services, testimonials
│   │   ├── About.tsx         # Company info, vision/mission, values, coverage
│   │   ├── Services.tsx      # 4 service overview sections
│   │   ├── ServiceDetail.tsx # Dynamic /services/:slug detail pages
│   │   ├── Industries.tsx    # 6 industry verticals
│   │   ├── Compliance.tsx    # Certifications & tender checklist
│   │   ├── Environmental.tsx # Environmental solutions & legislation
│   │   └── Contact.tsx       # Contact form + info + engagement process
│   ├── App.tsx               # Router + layout (Nav, Footer, WhatsApp)
│   ├── main.tsx              # Entry point
│   └── index.css             # Global styles + Tailwind layers
├── index.html                # SEO meta tags, JSON-LD, Google Fonts
├── tailwind.config.js        # Custom colors, fonts, animations
└── package.json
```

## Routes

| Path | Page |
|------|------|
| `/` | Homepage |
| `/about` | About EcoAxis |
| `/services` | Services overview |
| `/services/diesel-fuel` | Diesel & Fuel Supply detail |
| `/services/lubricants` | Industrial Lubricants detail |
| `/services/waste-management` | Waste Management detail |
| `/services/used-oil-disposal` | Used Oil Collection & Disposal detail |
| `/industries` | Industries We Serve |
| `/compliance` | Compliance & Certifications |
| `/environmental` | Environmental Solutions |
| `/contact` | Contact Us |

## Deployment Options

### Option 1: GitHub Pages

1. Push this repository to GitHub
2. Install gh-pages: `npm install -D gh-pages`
3. Add to package.json scripts: `"deploy": "gh-pages -d dist"`
4. Set `base` in `vite.config.ts` to `'/<repo-name>/'`
5. Run: `npm run build && npm run deploy`

### Option 2: Netlify

1. Push to GitHub
2. Connect repository in Netlify dashboard
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add `_redirects` file in `public/`: `/* /index.html 200`

### Option 3: Vercel

1. Push to GitHub
2. Import project in Vercel dashboard
3. Framework preset: Vite
4. Build command: `npm run build`
5. Output directory: `dist`

### Option 4: Static Hosting (Any Provider)

1. Run `npm run build`
2. Upload contents of `dist/` folder to your hosting provider
3. Configure server to redirect all routes to `index.html` (SPA routing)

## Form Configuration

Contact and quote forms use **FormSubmit.co** — no backend required.

- **Recipient**: info@ecoaxisgroup.co.za
- **Spam protection**: Honeypot field (hidden input)
- **Captcha**: Disabled via `_captcha: false`
- **Template**: Table format via `_template: table`

To change the recipient email, update the FormSubmit.co URL in:
- `src/components/QuoteModal.tsx` (line with `fetch('https://formsubmit.co/ajax/...')`)
- `src/pages/Contact.tsx` (same pattern)

**First-time setup**: The first form submission will trigger a confirmation email to the recipient address. Click the link in that email to activate form delivery. Subsequent submissions will be delivered immediately.

## SEO Features

- Complete meta tags (title, description, keywords, canonical, robots)
- Open Graph and Twitter Card meta tags
- Geo-targeting meta tags for South Africa
- JSON-LD Organization structured data
- Semantic HTML5 elements
- Clean URL structure

## Key Features

- **Lead generation**: Floating WhatsApp button, click-to-call, multiple quote CTAs, mobile sticky CTA bar
- **Animations**: Scroll-reveal effects via IntersectionObserver (CSS-based, no heavy JS)
- **Responsive**: Full mobile-first responsive design
- **Accessibility**: Reduced motion support, ARIA attributes, semantic HTML
- **Service detail pages**: Dynamic routing with FAQ accordions, process steps, benefits

## Customization

### Colors
Edit `tailwind.config.js` to adjust the eco-* color palette:
- `eco-deepest` (#061410) — darkest backgrounds
- `eco-forest` (#0d2818) — alternate sections
- `eco-lime` (#84cc16) — accent/CTA color
- `eco-mist` / `eco-muted` — text colors

### Phone Numbers
Search for `+27 71 517 8696` and update across components and pages.

### Logo
Replace `public/1482.png` with your logo file. The logo is referenced in Nav, Footer, and Home pages.

## Build Verification

```bash
npm run build
```

Output is in `dist/` — a single HTML file, one CSS bundle, and one JS bundle ready for static hosting.

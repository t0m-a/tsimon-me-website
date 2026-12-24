# tsimon.me — Senior Systems & NOC Engineer

> **Production Website for Thomas Mathieu Simon**  
> *Senior Systems & NOC Engineer · Backup & Recovery · Remote (La Paz, Bolivia — UTC-4)*

[![Status](https://img.shields.io/badge/Status-Operational-16a34a?style=flat-square)](https://tsimon.me)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg?style=flat-square)](LICENSE)
[![Architecture: Zero--Dependency](https://img.shields.io/badge/Architecture-Zero--Dependency-0284c7?style=flat-square)](index.html)
[![Multilingual](https://img.shields.io/badge/Languages-EN%20%7C%20FR%20%7C%20ES-334155?style=flat-square)](index.html)

---

## 1. Overview

`tsimon.me` is a static, zero-dependency, light-theme technical monograph site engineered for fast loading, clean readability, and verified operational credibility.

- **Semantic HTML5:** Accessible landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), ARIA labels, and live toast region.
- **Zero-Framework CSS (`style.css`):** CSS custom properties, responsive CSS Grid (`minmax(0, 1fr)`), fluid `clamp()` typography, crisp paper light palette (`#f8fafc` / `#ffffff` / `#16a34a` / `#0284c7`).
- **Lean JavaScript (`script.js`):** Zero external dependencies — clipboard copy buttons with accessible toast feedback and optional UTC-4 clock helper.
- **Multilingual Parity (`EN / FR / ES`):** Three synchronized standalone editions with matching tag counts, canonical URLs, Open Graph previews, and `hreflang` alternates:
  - **English (Primary):** [`index.html`](index.html)
  - **Français:** [`fr.html`](fr.html)
  - **Español:** [`es.html`](es.html)
- **SEO & Favicons:** Optimized SVG favicon (`favicon.svg` with light/dark variants), PNG/ICO fallbacks, [`sitemap.xml`](sitemap.xml), [`robots.txt`](robots.txt), and strict security headers ([`_headers`](_headers)).
- **Zero External Trackers:** No font CDNs, tracking pixels, or analytics scripts.

---

## 2. Page Structure

```
[00] TOP UTILITY BAR: Name/title eyebrow + EN / FR / ES switcher
 ├── [01] HERO: Plain-English operational pitch (systems, data safety, recovery, languages)
 ├── [02] CORE COMPETENCIES (4-column grid):
 │         ├── 01 / INFRASTRUCTURE (Azure, M365, VMware, Hyper-V, Linux/Windows, BCDR, FortiGate, SonicWall)
 │         ├── 02 / NOC OPERATIONS (Early-morning & business-hours coverage, patching, escalations, DR runbooks, clean queues)
 │         ├── 03 / MSP AT SCALE (100+ clients, 3,500+ endpoints, 90→20/day alerts, 3-site DR, ~5 TB freed, 61 DMARC domains)
 │         └── 04 / PEDAGOGY + TRAININGS (Minka Lab nonprofit workshops in La Paz & El Alto)
 ├── [03] PROJECTS (2-column grid):
 │         ├── boliviaremote.work (Cloudflare Workers, 26 vetted sources & ATS, hybrid semantic search, MCP)
 │         └── Hybrid Edge Infrastructure & Automated DR (on-prem, Cloudflare Zero Trust, WORM R2, multi-channel alerting)
 └── [04] CONTACTS (2-column grid):
           ├── Contracting scope & UTC-4 operational parameters
           └── Verified email (copy button), LinkedIn, and NOC Engineer resume download (PDF)
```

---

## 3. Resume Asset

- **NOC Engineer Resume (PDF):** [`assets/Thomas_Simon_NOC_Engineer.pdf`](assets/Thomas_Simon_NOC_Engineer.pdf) — linked directly from Section `[04]` on `index.html`, `fr.html`, and `es.html`, and indexed in [`sitemap.xml`](sitemap.xml).

---

## 4. Repository Structure

```
.
├── index.html                           # English edition (primary)
├── fr.html                              # French edition
├── es.html                              # Spanish edition
├── style.css                            # Styling system (light monograph, responsive grids)
├── script.js                            # Zero-dependency copy/toast & helper scripts
├── _headers                             # Security headers (HSTS, CSP, XFO, nosniff, Referrer-Policy)
├── sitemap.xml                          # Multilingual XML sitemap (EN / FR / ES + PDF resume)
├── robots.txt                           # Crawler directives & sitemap pointer
├── favicon.svg                          # Optimized vector/embedded favicon (light & dark)
├── favicon.ico                          # Legacy multi-resolution icon
├── favicon-96x96.png                    # Desktop browser icon
├── apple-touch-icon.png                 # Apple touch icon
├── LICENSE                              # GNU General Public License v3.0
├── README.md                            # Repository documentation
└── assets/
    └── Thomas_Simon_NOC_Engineer.pdf    # Current resume PDF
```

---

## 5. Local Preview & Verification

No build step required:

```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve .
```

Verify all local asset/page references across `index.html`, `fr.html`, and `es.html`:

```bash
node -e "
const fs = require('fs');
['index.html', 'fr.html', 'es.html'].forEach(p => {
  const html = fs.readFileSync(p, 'utf8');
  [...html.matchAll(/(?:src|href)=\"([^\"#:]+\\.(?:css|js|ico|png|svg|html|xml|pdf))\"/g)]
    .forEach(m => { if (!fs.existsSync(m[1])) console.error('Missing: ' + m[1] + ' in ' + p); });
});
console.log('Validation complete.');
"
```

---

## 6. License

Licensed under the [GNU General Public License v3.0](LICENSE).

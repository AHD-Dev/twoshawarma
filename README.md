<div align="center">

# 🌯 TWOSHWARMA — Portfolio Showcase & Open-Source Restaurant Template

**A nocturnal charcoal-shawarma restaurant landing page built as a frontend portfolio showcase — released under MIT so anyone can adapt it for their own real shop.**

[![MIT License](https://shields.io)](./LICENSE)
[![React](https://shields.io)](https://react.dev)
[![Vite](https://shields.io)](https://vite.dev)
[![Tailwind CSS](https://shields.io)](https://tailwindcss.com)
[![Portfolio Demo](https://shields.io)](https://github.com)

![TwoShwarma demo preview](./public/images/demo.jpeg)
*Nocturnal charcoal & ember UI — live Colombo status pill, smooth scroll reveals, and auto-sliding reviews.*

</div>

---

> ## ⚠️ Portfolio Demo & Fictional Data Notice
>
> **This project was created strictly as a design and frontend engineering showcase for my developer portfolio.**
>
> **"TwoShwarma" is a 100% fictional brand.** There is **no real shop** at this location in Batticaloa or anywhere else. All content displayed across the site — including the **shop name, address, map coordinates, phone numbers (`077 265 3437`, `078 997 6543`), menu prices, opening hours, customer review names/quotes, and photography** — is **fictional placeholder data** generated solely to demonstrate a realistic local business website.
>
> Any resemblance to a real restaurant, person, or phone number is **purely coincidental**.

> ## 🍴 Open-Source Starter Template (MIT License)
>
> Although built for my portfolio, this codebase is intentionally released under the **MIT License** as a free starter template.
>
> If you run a shawarma stall, café, bakery, or small business, you are welcome to clone this repository, replace the placeholder data in `src/data/shopData.js` with your real business details, and launch your own website **free forever** — just keep the `LICENSE` file intact.

---

## ✨ Key Engineering & UI Features

- ⚡ **React 18 + Vite 6 + Tailwind CSS 3** — clean architecture with zero heavy UI library bloat
- 🌙 **60-30-10 Nocturnal Charcoal & Ember Design System** — custom color, typography, and spacing tokens
- 📌 **Info TopBar + Sticky Navbar** — responsive navigation with mobile drawer toggle
- ⏱️ **Live Sri Lanka Status Pill (`Asia/Colombo`)** — dynamically calculates open hours (6:00 PM – 10:00 PM) and detects Friday closure in real time
- 🎬 **Synced Brand Preloader** — coordinates with scroll-reveal animations via a custom `app:loaded` event handshake (with fallback safety timer)
- 📜 **Accessible Scroll Reveals** — powered by `IntersectionObserver` with full `prefers-reduced-motion` support
- 🔝 **Smart Scroll-to-Top Button** — automatically positioned above the sticky mobile call bar
- 💬 **Auto-Sliding Review Marquee** — 15 fictional local reviews that pause smoothly on hover or keyboard focus
- 🍔 **Single-Open FAQ Accordion** — smooth CSS `grid-rows` height transition with ARIA attributes
- 🗺️ **Interactive Google Maps Embed** — desaturated dark-mode styling that transitions to full color on hover
- 🖼️ **Smart Image Component (`SmartImage`)** — lazy loading, smooth fade-in, zoom + shine hover sweep (`.shot`), and branded fallback UI
- 🍟 **Instant Menu Category Filtering** — smooth fade transitions across Wraps, Burgers & Sandwiches, and Chai
- 📞 **Conversion-Focused CTAs** — sticky mobile call bar and direct tap-to-call actions
- 🔍 **Technical SEO & AI Discoverability** — runtime Schema.org `Restaurant` JSON-LD injection, `sitemap.xml`, `robots.txt`, and `llms.txt`
- 📦 **Optimized Production Build** — section-level code splitting via `React.lazy` and Terser minification with sourcemaps disabled

---

## 🚀 Quick Start

```bash
# 1. Clone the repository
git clone https://github.com
cd two-shawarma

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev

# 4. Build and preview production bundle
npm run build
npm run preview
```

---

## 🛠️ Rebrand for a Real Shop (5-Minute Setup)

All placeholder content is centralized so you can customize the entire site from one place:

| What to Change | File Location |
|---|---|
| Shop name, tagline, phone numbers, hours, city | `src/data/shopData.js` → `SHOP_CONFIG` |
| Menu items, LKR prices, categories, image paths | `src/data/shopData.js` → `MENU_ITEMS` |
| Customer reviews, FAQs, delivery steps, schedule | `src/data/shopData.js` |
| Map pin & address query | `src/components/sections/MapSection.jsx` → `SHOP_QUERY` |
| Food & hero photography | `public/images/` |
| Page title, meta tags & favicon | `index.html` & `public/favicon.svg` |
| Canonical URL & crawler files | `.env.example`, `public/sitemap.xml`, `public/robots.txt`, `public/llms.txt` |

> Updating `src/data/shopData.js` automatically updates the live status pill, Schema.org JSON-LD metadata, footer details, and call-to-action buttons.

---

## 🖼️ Image Assets (`public/images/`)

| File | Used In |
|---|---|
| `hero-shawarma.jpg` | Hero section showcase |
| `mutton-shawarma.jpg` | Nightly Menu & Chef's Signature Spotlight |
| `chicken-shawarma.jpg` | Nightly Menu & Classic Evening Pairing |
| `burger.jpg` | Nightly Menu |
| `sandwich.jpg` | Nightly Menu |
| `chai.jpg` | Nightly Menu |
| `demo.jpeg` | README documentation preview |

---

## 🗂️ Project Structure

```text
twoshwarma/
├── public/
│   ├── images/            # AI-generated sample food photography & demo shot
│   ├── favicon.svg        # Brand favicon
│   ├── llms.txt           # Structured summary for AI crawlers (sample data)
│   ├── robots.txt         # Search engine crawler rules
│   └── sitemap.xml        # XML sitemap
├── src/
│   ├── components/
│   │   ├── layout/        # TopBar, Navbar, Footer, MobileCallBar
│   │   ├── sections/      # Hero, TickerBand, CraftHeritage, SignatureSpotlight,
│   │   │                  # NightlyMenu, DeliverySteps, HoursAndZone,
│   │   │                  # LocalVoices, MapSection, FaqSection, FinalCta
│   │   └── ui/            # Preloader, Reveal, ScrollTopButton,
│   │                      # SmartImage, StatusPill, Icons
│   ├── data/
│   │   └── shopData.js    # Centralized fictional demo data
│   ├── hooks/
│   │   ├── useShopStatus.js   # Asia/Colombo live open/closed logic
│   │   └── useSourceGuard.js  # Production context-menu/shortcut guard
│   ├── utils/
│   │   └── injectSchema.js    # Dynamic Schema.org JSON-LD generator
│   ├── App.jsx            # Lazy-loaded section layout
│   ├── index.css          # Design tokens & custom keyframe animations
│   └── main.jsx           # React entry point
├── .env.example           # Example environment variable
├── index.html             # HTML entry & metadata
├── LICENSE                # MIT License
├── package.json           # Dependencies & scripts
├── README.md              # Project documentation
├── tailwind.config.js     # Custom Tailwind theme tokens
├── THIRD_PARTY.md         # Third-party libraries & asset attributions
└── vite.config.js         # Vite + Terser build configuration
```

---

## 🧩 Third-Party Credits & Licensing

All open-source packages, external services, and media attributions are documented in [THIRD_PARTY.md](./THIRD_PARTY.md).

Released under the [MIT License](./LICENSE):
- ✅ **Free to use** for personal, portfolio, or commercial restaurant websites.
- ✅ **Free to modify and distribute** as long as the original copyright and license notice remain included.
- ⚠️ **Provided "as is"** without warranty or liability.

---

<div align="center">

**Designed & Built by [Maseer Ahamed (AHD-Dev)](https://github.com)**
*Portfolio Demo Project • MIT License © 2026*

</div>

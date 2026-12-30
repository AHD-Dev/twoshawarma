<div align="center">

# 🌯 TWOSHWARMA — Open-Source Restaurant Landing Page (Demo)

**A fictional charcoal-shawarma grill in Batticaloa, Sri Lanka — built as a free, production-quality portfolio & starter template that anyone can take and adapt for their own shop.**


[![MIT License](https://img.shields.io/badge/License-MIT-E5893B.svg?style=flat-square)](./LICENSE)
[![React](https://img.shields.io/badge/React-18.3-61dafb.svg?style=flat-square&logo=react&logoColor=61dafb)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6.0-646cff.svg?style=flat-square&logo=vite&logoColor=646cff)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8.svg?style=flat-square&logo=tailwindcss&logoColor=38bdf8)](https://tailwindcss.com)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](https://makeapullrequest.com)



![TwoShwarma demo preview](./public/images/demo.jpeg)

*Nocturnal charcoal & ember UI — live status pill, smooth scroll reveals, auto-sliding reviews.*

</div>

---

> ## ⚠️ Portfolio Demo Project — Not a Real Restaurant
>
> **"TwoShwarma" is a 100% fictional brand created purely as a portfolio design & development demo.**
> There is **no actual shop** at this address in Batticaloa (or anywhere else). Everything you see — shop name, menu items, prices, phone numbers, opening hours, customer review names/quotes, delivery zones, and the map pin — is **fictional sample content** used to demonstrate a complete, production-ready restaurant website.
>
> Any resemblance to a real business, person, or phone number is **purely coincidental**.

> ## 🍴 Why MIT? — Built as a Free Starter Template
>
> This project is released under the **MIT License** so anyone can use it as a **starter template**.
>
> Run a shawarma stall, a café, a bakery, a salon, or a studio? Clone this repository, replace the name, photos, menu, prices, phone numbers, and map pin with your own, and launch your site. **Free forever, no permission required** — just keep the `LICENSE` file intact.

---

## ✨ Features

- ⚡ **React 18 + Vite 6 + Tailwind CSS 3** — zero extra runtime dependencies
- 🌙 **60-30-10 Nocturnal Charcoal & Ember design system** with custom spacing/type tokens
- 📌 **Info TopBar + sticky Navbar** with responsive mobile menu
- ⏱️ **Live Sri Lanka status pill** (`Asia/Colombo`) — Open 6–10 PM, auto-detects Friday closure
- 🎬 **Brand preloader** synced with scroll-reveal animations (`app:loaded` handshake)
- 📜 **Scroll-reveal sections** via IntersectionObserver — `prefers-reduced-motion` safe
- 🔝 **Scroll-to-top button** positioned above the sticky mobile call bar
- 💬 **15 sample reviews in an auto-sliding marquee** (pauses on hover / focus)
- 🍔 **Smooth FAQ accordion** — CSS grid-rows height animation, single-open behavior
- 🗺️ **Real Google Map embed** (`#find-us`) with desaturate → color hover
- 🖼️ **Image hover effects** — zoom + shine sweep (`.shot`), lazy load + fade-in with branded fallback (`SmartImage`)
- 🍟 **Menu category tabs** with fade transition on filter
- 📞 **Sticky mobile call bar** + tap-to-call CTAs everywhere
- 🔍 **SEO ready** — runtime Schema.org `Restaurant` JSON-LD, `sitemap.xml`, `robots.txt`, `llms.txt` for AI crawlers
- 🛡️ **Source guard** in production builds (right-click / devtools shortcut blocking)
- 📦 **Code-split sections** via `React.lazy` + Terser minification, no sourcemaps

## 🚀 Quick Start

```bash
# 1. Clone
git clone https://github.com
cd two-shawarma

# 2. Install
npm install

# 3. Dev server
npm run dev

# 4. Production build + preview
npm run build
npm run preview
```

## 🛠️ Make It Your Shop (5-Minute Rebrand)

| What | Where |
|---|---|
| Shop name, tagline, phones, hours, city | `src/data/shopData.js` → `SHOP_CONFIG` |
| Menu items, prices, categories, images | `src/data/shopData.js` → `MENU_ITEMS` |
| Reviews, FAQs, delivery steps, weekly schedule | `src/data/shopData.js` (same file) |
| Map pin / address | `src/components/sections/MapSection.jsx` → `SHOP_QUERY` |
| Photos | `public/images/` (keep filenames, or update refs in `shopData.js`) |
| Page title / meta / favicon | `index.html` & `public/favicon.svg` |
| Your domain | `sitemap.xml`, `robots.txt`, `llms.txt` |

> Change **one file** (`shopData.js`) and the status pill, JSON-LD schema, footer & CTAs all update automatically.

## 🖼️ Image Assets

Drop your photography into `public/images/`:

| File | Used in |
|---|---|
| `hero-shawarma.jpg` | Hero section |
| `mutton-shawarma.jpg` | Menu + Signature Spotlight |
| `chicken-shawarma.jpg` | Menu + Pairing card |
| `burger.jpg` | Menu |
| `sandwich.jpg` | Menu |
| `chai.jpg` | Menu |
| `demo.jpeg` | README preview only |

> Missing images automatically fall back to a styled branded placeholder (`SmartImage`).

## 🗂️ Project Structure

```text
two-shawarma/
├── public/
│   ├── images/            # sample photography + demo shot
│   ├── favicon.svg
│   ├── llms.txt           # AI crawler brief (sample content)
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── layout/        # TopBar, Navbar, Footer, MobileCallBar
│   │   ├── sections/      # Hero, TickerBand, SignatureSpotlight, NightlyMenu,
│   │   │                  # CraftHeritage, DeliverySteps, LocalVoices,
│   │   │                  # MapSection, HoursAndZone, FaqSection, FinalCta
│   │   └── ui/            # Preloader, Reveal, ScrollTopButton,
│   │                      # SmartImage, StatusPill, Icons
│   ├── data/shopData.js   # ← ALL sample content lives here
│   ├── hooks/             # useShopStatus, useSourceGuard
│   ├── utils/             # injectSchema (JSON-LD)
│   ├── App.jsx
│   ├── index.css          # design tokens + animation CSS
│   └── main.jsx
├── .env.example
├── index.html
├── LICENSE                # MIT
├── package.json
├── README.md
├── tailwind.config.js
├── THIRD_PARTY.md         # Third-party attributions
└── vite.config.js
```

## 🧩 Third-Party Credits

Full attribution details are available in [THIRD_PARTY.md](./THIRD_PARTY.md). This project uses:

| Dependency / Service | License | Role |
|---|---|---|
| [React](https://react.dev) | MIT | UI library |
| [Vite](https://vite.dev) | MIT | Dev server + build tooling |
| [Tailwind CSS](https://tailwindcss.com) | MIT | Styling system |
| [Terser](https://terser.org) | BSD-2-Clause | Production minification |
| [Google Fonts](https://google.com) | SIL OFL | Typography (served at runtime) |
| [Google Maps Embed](https://google.com) | Google Maps Terms | Map iframe (no API key used) |

Demo photography is **AI-generated sample content** and depicts a fictional business. No analytics, no tracking, no external SDKs beyond the two services above.

## 📄 License

Released under the [MIT License](./LICENSE) — free to use, modify, and distribute for personal or commercial projects as long as the copyright and license notice remain included.

## 🔎 Disclaimer

- This repository is a **portfolio demo / template**. "TwoShwarma Batticaloa" does not exist as a real business.
- Phone numbers, reviews, prices, and hours are **fictional sample data**.
- The embedded map points to the city of Batticaloa **for demonstration only**.

---

<div align="center">

Built by **[Maseer Ahamed (AHD-Dev)](https://github.com/AHD-Dev)** • © 2026 MIT License

</div>

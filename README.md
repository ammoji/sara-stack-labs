# Sara Stack Labs — Portfolio Site

**Built for Scale.** Portfolio and freelance studio site for **Aman Sorout / Sara Stack Labs**, built with **React + Vite + Tailwind CSS**.

- 🌐 **Domain:** [SaraStackLabs.com](https://sarastacklabs.com) (booking in progress)
- 📩 **Email:** [SaraStackLabs@gmail.com](mailto:SaraStackLabs@gmail.com)
- 📞 **Phone:** [+91 85278 80902](tel:+918527880902)
- 📍 **Studio address:** 1268, Sector 2, Ballabgarh, Faridabad, Haryana 121004, India

---

## Quick start

```bash
# 1. Install dependencies (one time)
npm install

# 2. Start dev server (opens http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

You need **Node.js 18+** installed. If you don't have it, grab it from [nodejs.org](https://nodejs.org).

---

## Project structure

```
portfolio/
├── index.html                 Root HTML — Vite entry point
├── package.json               Dependencies and scripts
├── vite.config.js             Vite config
├── tailwind.config.js         Tailwind theme (colors, fonts, animations)
├── postcss.config.js          PostCSS plugins
├── .gitignore
├── README.md                  This file
├── freelance-copy.md          LinkedIn / Upwork / Fiverr / resume copy
└── src/
    ├── main.jsx               React entry — mounts <App />
    ├── App.jsx                Top-level layout + scroll-reveal observer
    ├── index.css              Tailwind directives + global theme styles
    └── components/
        ├── Nav.jsx            Sticky nav with mobile menu
        ├── Hero.jsx           Hero with gradient headline + CTAs
        ├── About.jsx          Aman's story + quick facts
        ├── Skills.jsx         Six skill-group cards
        ├── Projects.jsx       Grocery / Food Delivery project card
        ├── Services.jsx       Eight freelance service cards
        ├── Contact.jsx        Contact CTA with email + social links
        └── Footer.jsx
```

---

## Customize (15-minute checklist)

1. **Social links** — open `src/components/Contact.jsx` and replace the placeholder URLs (search for `your-linkedin-handle`, `your-github-handle`, `your-upwork-handle`). LinkedIn / Upwork are being set up — keep placeholders until you have the real URLs.
2. **Hero headline** — edit `src/components/Hero.jsx` if you want a different angle.
3. **About text** — `src/components/About.jsx`.
4. **Skills** — edit the `groups` array in `src/components/Skills.jsx`.
5. **Add more projects** — duplicate the `<article>` block in `src/components/Projects.jsx`.
6. **Services & pricing** — `src/components/Services.jsx`.
7. **Client logo strip** — `src/components/LogoStrip.jsx` has 6 placeholder client wordmarks (Northbloom, Stackwise, Forge Labs, Veriflow, Helio, Atlas Co). Replace the `logos` array with real client names as you sign them. For image logos, drop PNGs/SVGs into `public/clients/` and swap each entry for `<img src="/clients/your-client.png" />`. Hide the whole section by removing `<LogoStrip />` from `src/App.jsx` if you don't want it yet.
8. **Brand color** — `tailwind.config.js` → `theme.extend.colors.accent`.

---

## Deploy

### Vercel (recommended — free, fast)
1. Push this folder to a GitHub repo (e.g. `sara-stack-labs/portfolio`).
2. Sign up at [vercel.com](https://vercel.com), click **Add New → Project**, import the repo.
3. Vercel detects Vite automatically. Click **Deploy**. Done.
4. Once `SaraStackLabs.com` is booked: **Settings → Domains → Add** → point your DNS A/CNAME records to Vercel as instructed.

### Netlify
1. Push to GitHub.
2. At [app.netlify.com](https://app.netlify.com) → **Add new site → Import from Git**.
3. Build command: `npm run build`. Publish directory: `dist`.
4. Deploy. Add custom domain after.

### GitHub Pages
1. Add `base: '/your-repo-name/'` to `vite.config.js`.
2. Build: `npm run build` (output in `dist/`).
3. Push `dist/` to a `gh-pages` branch.
4. Enable Pages in repo settings.

---

## Going live checklist

- [ ] Book `SaraStackLabs.com` domain (in progress)
- [ ] Create `SaraStackLabs@gmail.com` (in progress)
- [ ] Create LinkedIn for Aman Sorout → update `src/components/Contact.jsx`
- [ ] Create Upwork profile → update `src/components/Contact.jsx`
- [x] GitHub account ready: [github.com/ammoji](https://github.com/ammoji) (wired into Contact)
- [ ] (Optional) Create GitHub org `sara-stack-labs` for studio-branded repos
- [ ] Push this repo to GitHub as `ammoji/portfolio` (or `ammoji/sara-stack-labs`)
- [ ] Deploy to Vercel
- [ ] Connect `SaraStackLabs.com` to Vercel
- [ ] Add Google Search Console verification
- [ ] Post on LinkedIn announcing the studio

---

## Tech stack

- **[React 18](https://react.dev)** — component-based UI
- **[Vite 5](https://vitejs.dev)** — instant dev server, optimized prod build
- **[Tailwind CSS 3](https://tailwindcss.com)** — utility-first styling
- **Google Fonts** — Inter for UI, JetBrains Mono for code accents

No router, no state library, no analytics — kept deliberately lean. Easy to add later if needed.

---

## Freelance copy

`freelance-copy.md` has ready-to-paste copy for Aman's LinkedIn About, Upwork profile, four Fiverr gigs, and resume summaries — plus a tactical 6-step plan to attract clients.

---

## Roadmap ideas

- [ ] Add project screenshots (drop images in `public/` and reference with `/your-image.png`)
- [ ] Add a blog section (consider Astro or Next.js if scope grows)
- [ ] Add a contact form (Formspree, Netlify Forms, or Resend)
- [ ] Add light-mode toggle
- [ ] Add testimonials section once you have a few client reviews

---

© Sara Stack Labs · Founded by Aman Sorout · 2026

# LangProtect Web

> **Enterprise AI Security Platform** — a production-ready Next.js marketing site
> inspired by [LangProtect](https://www.langprotect.com/).
> Blocks prompt injections, prevents data leaks, and governs AI agents in real time.

---

## ✨ What's inside

| Section | Description |
|---|---|
| **Navbar** | Sticky, scroll-aware nav with mobile drawer |
| **Hero** | Full-viewport landing with animated shield, live threat chips, and dual CTA |
| **Platform** | Three-pillar overview — Visibility, Protection, Governance |
| **Features** | Guardia / Armor / Vector product cards |
| **How It Works** | 4-step inline firewall flow |
| **Stats** | Key metrics + customer testimonials |
| **CTA** | Email-capture demo-request form with success state |
| **Footer** | Full site-map with social links |

---

## 🛠 Tech stack

- **[Next.js 14](https://nextjs.org/)** — App Router, server components
- **[TypeScript](https://www.typescriptlang.org/)** — strict mode throughout
- **[Tailwind CSS 3](https://tailwindcss.com/)** — utility-first, custom design tokens
- **[Lucide React](https://lucide.dev/)** — icon set
- **[Framer Motion](https://www.framer.com/motion/)** — installed, ready for page transitions

### Design tokens

| Token | Value | Role |
|---|---|---|
| `void` | `#040B14` | deepest background |
| `abyss` | `#071A2B` | card surfaces |
| `slate` | `#0D2740` | borders / subtle bg |
| `teal` | `#2DD4BF` | primary accent — the "shield pulse" |
| `cyan` | `#67E8F9` | secondary highlight |
| `amber` | `#F59E0B` | warning / gold tier |
| `crimson` | `#EF4444` | danger / breach |
| `snow` | `#F0F9FF` | body text |
| `mist` | `#94A3B8` | secondary text |

**Fonts:** Space Grotesk (display) · Inter (body) · JetBrains Mono (mono/code)

---

## 🚀 Getting started

### Prerequisites

- Node.js ≥ 18
- npm / yarn / pnpm

### Install & run locally

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_ORG/langprotect-web.git
cd langprotect-web

# 2. Install dependencies
npm install

# 3. Copy env file
cp .env.example .env.local

# 4. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project structure

```
langprotect-web/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout + metadata
│   │   └── page.tsx            # Home page (assembles all sections)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx      # Sticky navigation
│   │   │   └── Footer.tsx      # Site footer
│   │   └── sections/
│   │       ├── Hero.tsx        # Landing hero
│   │       ├── Platform.tsx    # Visibility / Protection / Governance
│   │       ├── Features.tsx    # Guardia · Armor · Vector product cards
│   │       ├── HowItWorks.tsx  # 4-step inline firewall flow
│   │       ├── Stats.tsx       # Metrics + testimonials
│   │       └── CTA.tsx         # Demo request form
│   └── styles/
│       └── globals.css         # Tailwind directives + global styles
├── public/                     # Static assets
├── .env.example
├── .gitignore
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## 🧱 Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Build for production |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

---

## ☁️ Deployment

### Vercel (recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo directly at [vercel.com](https://vercel.com) — zero-config
Next.js deployment.

### Docker

```dockerfile
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 🔧 Customisation guide

### Change brand colours

Edit `tailwind.config.js` → `theme.extend.colors` and `src/styles/globals.css` → `:root`.

### Add a new section

1. Create `src/components/sections/MySectionName.tsx`
2. Import and place it in `src/app/page.tsx`
3. Add a nav anchor in `Navbar.tsx`

### Connect a real CRM / form backend

In `src/components/sections/CTA.tsx`, replace the `handleSubmit` stub with a `fetch`
call to your API route or third-party (HubSpot, Resend, etc.).

---

## 🏗 Roadmap

- [ ] Add Framer Motion page-load animations
- [ ] Dark/light mode toggle
- [ ] Blog section with MDX support
- [ ] Pricing page
- [ ] AI Escape Room game integration
- [ ] i18n (multi-language support)

---

## 📄 License

MIT © [Your Name / Your Org]

---

## 🙏 Inspiration

Built with reference to [LangProtect](https://www.langprotect.com/) — enterprise AI
security software protecting LLM apps from prompt injection, data leaks, and unsafe
outputs. Visit their site to learn more about the real product.

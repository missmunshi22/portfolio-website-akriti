# Akriti Munshi – Product Manager Portfolio

A modern, fully responsive product manager portfolio built with **Next.js 14**, **TypeScript**, **TailwindCSS**, and **Framer Motion**.

## ✨ Features

- **Dark / Light Mode** toggle (persists via `next-themes`)
- **Smooth Framer Motion animations** — staggered hero reveal, scroll-triggered section entrances
- **Scroll progress bar** — thin gradient bar tracking page position
- **Sticky glass navbar** with mobile hamburger drawer
- **Full case study pages** — Twitter AARRR, Meal Planning MVP, Uber Reserve
- **Responsive mobile-first layout** — tested at 375px, 768px, 1440px
- **SEO-optimized** with Open Graph metadata

## 🗂 Folder Structure

```
akriti-portfolio/
├── app/
│   ├── case-studies/
│   │   ├── twitter-aarrr/page.tsx
│   │   ├── meal-planning-mvp/page.tsx
│   │   └── uber-reserve/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── src/
│   └── components/
│       ├── Navbar.tsx
│       ├── Footer.tsx
│       ├── ThemeProvider.tsx
│       ├── ScrollProgressBar.tsx
│       └── sections/
│           ├── Hero.tsx
│           ├── About.tsx
│           ├── Experience.tsx
│           ├── CaseStudies.tsx
│           ├── Skills.tsx
│           ├── Certifications.tsx
│           └── Contact.tsx
├── public/
│   └── resume.pdf          ← Add your resume PDF here
├── tailwind.config.ts
├── next.config.mjs
└── package.json
```

## 🚀 Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

## 📦 Build

```bash
npm run build
npm run start
```

---

## ☁️ Deploying to Vercel (Recommended)

Vercel is the official hosting platform for Next.js with zero-config deployment.

### Option 1 – Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy from project root
vercel

# Follow prompts — select existing project or create new
# Production deploy:
vercel --prod
```

### Option 2 – GitHub Integration (Recommended)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repository
4. Vercel auto-detects Next.js — click **Deploy**
5. Every `git push` to `main` auto-deploys

**Custom Domain**: In Vercel project settings → Domains → Add your domain.

---

## 🌐 Deploying to Netlify

### Option 1 – Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Build the project
npm run build

# Deploy
netlify deploy --dir=.next --prod
```

### Option 2 – Netlify Dashboard + GitHub

1. Push repo to GitHub
2. Go to [netlify.com](https://netlify.com) → **Add New Site → Import from Git**
3. Connect GitHub and select the repo
4. Build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
5. Click **Deploy Site**

> **Note**: Add a `netlify.toml` at root for Next.js compatibility:
> ```toml
> [build]
>   command = "npm run build"
>   publish = ".next"
>
> [[plugins]]
>   package = "@netlify/plugin-nextjs"
> ```
> Install the plugin: `npm install -D @netlify/plugin-nextjs`

---

## 📄 Resume PDF

Place your resume as `public/resume.pdf` — the **Download Resume** button and navbar link will automatically serve it.

## 🎨 Customization

- **Colors**: Edit CSS variables in `app/globals.css` (`:root` for light, `.dark` for dark)
- **Content**: All content is inline in the component files under `src/components/sections/`
- **LinkedIn URL**: Search and replace `linkedin.com/in/akritimunshi` with your actual LinkedIn URL
- **GitHub URL**: Update `github.com/akritimunshi` in `Footer.tsx`

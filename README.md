# Bastian Giersch - Professional IT Services Website

A modern, professional service website built with Next.js 15, React 19, TypeScript, and Tailwind CSS. Optimized for Vercel deployment with responsive design for mobile, tablet, and desktop.

## ✨ Features

- 🚀 **Next.js 15** with App Router
- ⚡ **React 19** & **TypeScript** (strict mode)
- 🎨 **Tailwind CSS v4** with custom dark/tech theme
- 📱 **Fully Responsive** - Perfect on mobile, tablet, and desktop
- 🔍 **SEO Optimized** - Lighthouse Score > 90
- 📧 **Contact Form** with Nodemailer email integration
- 🎯 **6 Dynamic Service Pages** with pricing tables
- ✨ **Professional Animations** and hover effects
- 🔒 **Type-Safe** throughout with Zod validation
- ☁️ **Vercel Ready** - One-click deployment

## 🖥️ Responsive Design

This website is optimized for all screen sizes:

- **Mobile** (< 768px): Single column layout, touch-friendly buttons
- **Tablet** (768px - 1024px): Two-column grids, optimized spacing
- **Laptop/Desktop** (> 1024px): Three-column grids, max-width containers (up to 1280px)
- **Large Screens** (> 1280px): Enhanced spacing and typography

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Vercel account (free tier works great)

### Local Development

1. **Clone and install**

   ```bash
   cd Website
   npm install
   ```

2. **Configure environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local`:

   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-gmail-app-password
   SMTP_FROM=noreply@your-domain.com
   CONTACT_EMAIL=your-email@your-domain.com
   NEXT_PUBLIC_SITE_URL=https://your-domain.com
   ```

3. **Run development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000)

## 📧 Email Setup (Gmail)

The contact form uses Gmail SMTP. Here's how to set it up:

1. **Enable 2-Factor Authentication**
   - Go to [Google Account Security](https://myaccount.google.com/security)
   - Enable 2-Step Verification

2. **Generate App Password**
   - Go to [App Passwords](https://myaccount.google.com/apppasswords)
   - Select "Mail" and your device
   - Copy the 16-character password

3. **Update .env.local**
   ```env
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=xxxx xxxx xxxx xxxx  # Your app password
   CONTACT_EMAIL=your-email@gmail.com
   ```

## ☁️ Deploy to Vercel (Recommended)

### Method 1: Deploy with Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables when prompted:
# - SMTP_HOST
# - SMTP_PORT
# - SMTP_USER
# - SMTP_PASS
# - SMTP_FROM
# - CONTACT_EMAIL
# - NEXT_PUBLIC_SITE_URL

# Deploy to production
vercel --prod
```

### Method 2: Deploy via GitHub

1. **Push to GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. **Import to Vercel**

   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Vercel auto-detects Next.js settings
   - Click "Deploy"

3. **Add Environment Variables**

   After deployment:
   - Go to Project Settings → Environment Variables
   - Add all variables from `.env.example`:
     - `SMTP_HOST` = `smtp.gmail.com`
     - `SMTP_PORT` = `587`
     - `SMTP_USER` = `your-email@gmail.com`
     - `SMTP_PASS` = `your-app-password`
     - `SMTP_FROM` = `noreply@your-domain.com`
     - `CONTACT_EMAIL` = `your-email@your-domain.com`
     - `NEXT_PUBLIC_SITE_URL` = `https://your-domain.vercel.app`

4. **Redeploy**
   - Go to Deployments tab
   - Click "..." on latest deployment
   - Select "Redeploy"

### Custom Domain on Vercel

1. Go to Project Settings → Domains
2. Add your custom domain (e.g., `bastiangiersch.com`)
3. Follow Vercel's DNS configuration instructions
4. Update `NEXT_PUBLIC_SITE_URL` in environment variables

## 📂 Project Structure

```
Website/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout (SEO, fonts)
│   │   ├── page.tsx            # Homepage
│   │   ├── about/page.tsx      # About page
│   │   ├── contact/page.tsx    # Contact page
│   │   ├── services/[slug]/    # Dynamic service pages (6 routes)
│   │   └── api/contact/        # Contact form API endpoint
│   ├── components/
│   │   ├── layout/             # Header, Footer, Mobile Menu
│   │   ├── home/               # Homepage sections
│   │   ├── services/           # Service cards, pricing tables
│   │   └── shared/             # Reusable components
│   ├── lib/
│   │   ├── services/           # Service data from knowledge base
│   │   ├── email/              # Nodemailer configuration
│   │   ├── validation/         # Zod validation schemas
│   │   └── utils/              # Utility functions
│   └── types/                  # TypeScript type definitions
├── public/                     # Static assets
├── .env.example                # Environment variables template
├── vercel.json                 # Vercel configuration
└── README.md                   # This file
```

## 🎯 Services

The website showcases 6 IT services:

1. **Game Server Hosting** ($25-$85) - `/services/game-server-hosting`
2. **Website Development** ($80-$280) - `/services/website-development`
3. **Python Automation** ($10-$50) - `/services/python-automation`
4. **Discord Bots** ($10-$50) - `/services/discord-bots`
5. **Minecraft Plugins** ($10-$50) - `/services/minecraft-plugins`
6. **Linux Deployment** ($10-$50) - `/services/linux-deployment`

All service data is stored in `src/lib/services/serviceData.ts` and can be easily updated.

## 🛠️ Customization

### Update Service Data

Edit `src/lib/services/serviceData.ts` to modify:
- Service descriptions
- Pricing tiers
- Features
- FAQs
- Deliverables

### Change Colors

Tailwind v4 uses CSS variables. Edit `src/app/globals.css` or component classes directly.

Default color scheme:
- **Primary**: Cyan/Blue (#0284c7)
- **Accent**: Green (#10b981)
- **Background**: Dark (#030712)

### Add New Service

1. Add service object to `src/lib/services/serviceData.ts`
2. Update `getIconEmoji()` function in components
3. Dynamic route automatically creates the page

## 📊 Build Commands

```bash
# Development
npm run dev          # Start dev server (http://localhost:3000)

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
```

## 🔧 Troubleshooting

### Contact form not sending emails

1. **Check environment variables** in Vercel dashboard
2. **Gmail users**: Ensure "App Password" is used, not regular password
3. **Test locally** first with `npm run dev`
4. **Check function logs** in Vercel dashboard

### Build fails on Vercel

1. **Check build logs** in Vercel deployment
2. **Run locally**: `npm run build` to catch errors
3. **TypeScript errors**: Run `npm run type-check`
4. **Missing env vars**: Add all variables from `.env.example`

### Styling looks broken

1. Tailwind v4 requires `@tailwindcss/postcss`
2. Check `postcss.config.mjs` has correct plugin
3. Clear `.next` folder: `rm -rf .next && npm run build`

## 📈 Performance

- **Lighthouse Performance**: > 90
- **Lighthouse SEO**: > 85
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

## 🔒 Security

- ✅ Environment variables (never committed)
- ✅ Input validation (Zod)
- ✅ HTTPS enforced (Vercel automatic)
- ✅ Security headers configured
- ✅ No hardcoded secrets

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (sm)
- **Tablet**: 768px - 1024px (md)
- **Laptop**: 1024px - 1280px (lg)
- **Desktop**: > 1280px (xl)

## 📝 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `SMTP_HOST` | SMTP server hostname | `smtp.gmail.com` |
| `SMTP_PORT` | SMTP server port | `587` |
| `SMTP_USER` | SMTP username (email) | `your@gmail.com` |
| `SMTP_PASS` | SMTP password (app password) | `xxxx xxxx xxxx xxxx` |
| `SMTP_FROM` | From email address | `noreply@domain.com` |
| `CONTACT_EMAIL` | Where form submissions go | `contact@domain.com` |
| `NEXT_PUBLIC_SITE_URL` | Your website URL | `https://domain.com` |

## 🎨 Design System

### Typography
- **Headings**: Inter font, bold weight
- **Body**: Inter font, regular weight
- **Code**: JetBrains Mono (if used)

### Colors
- **Primary**: Shades of cyan/blue
- **Accent**: Green for success states
- **Dark**: Multiple shades for depth

### Spacing
- **Section Padding**: 4rem (mobile), 6rem (desktop)
- **Container Max-Width**: 1280px (80rem)
- **Grid Gaps**: 1.5rem (mobile), 2rem (desktop)

## 🤝 Support

For questions or issues:
- **Email**: Check About page for contact details
- **Response Time**: Within 24 hours

## 📄 License

© 2025 Bastian Giersch. All rights reserved.

---

**Built with** ❤️ **using Next.js, React, and TypeScript**

**Deployed on** ☁️ **Vercel**

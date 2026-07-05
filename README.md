# Growthminth Marketing Website

A premium, production-ready digital marketing agency website built with React, Vite, Tailwind CSS, and Three.js.

## Features

- **3D Starfield Background** — Animated rotating starfield using Three.js
- **Scroll Animations** — GSAP-powered word reveals, fade-ins, and staggered animations
- **Responsive Design** — Mobile-first, fully responsive across all devices
- **SEO Optimized** — Meta tags, Open Graph, Twitter Cards, Schema.org, sitemap.xml
- **Performance** — Code splitting, lazy loading, optimized images
- **Accessibility** — ARIA labels, semantic HTML, keyboard navigation
- **Cookie Notice** — GDPR-compliant cookie consent banner
- **Floating CTA** — Bottom CTA bar that appears on scroll
- **Smooth Scrolling** — Lenis-like smooth scroll navigation
- **404 & Thank You Pages** — Complete page coverage

## Tech Stack

- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS
- Three.js (3D starfield)
- GSAP + ScrollTrigger (animations)
- Lucide React (icons)
- React Router (routing)

## Deployment to Cloudflare Pages

### Method 1: Direct Upload

1. Build the project:
```bash
npm run build
```

2. The `dist/` folder contains the static site.

3. Go to Cloudflare Dashboard → Pages → Create a project.

4. Upload the `dist/` folder.

### Method 2: Git Integration

1. Push this project to a Git repository (GitHub/GitLab).

2. In Cloudflare Pages, connect your repository.

3. Set build command: `npm run build`

4. Set build output directory: `dist`

5. Deploy!

### Method 3: Wrangler CLI

```bash
# Install Wrangler
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Deploy
wrangler pages deploy dist --project-name=growthminth-marketing
```

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
├── public/
│   ├── assets/              # Brand assets (logo, founder photo)
│   ├── images/              # Portfolio & testimonial images
│   ├── robots.txt           # SEO robots file
│   └── sitemap.xml          # SEO sitemap
├── src/
│   ├── components/          # Shared components
│   │   ├── Starfield.tsx    # 3D background
│   │   ├── Navigation.tsx   # Sticky nav
│   │   ├── Footer.tsx       # Footer
│   │   ├── ScrollToTop.tsx  # Back to top button
│   │   ├── CookieNotice.tsx # Cookie banner
│   │   └── FloatingCTA.tsx  # Bottom CTA bar
│   ├── sections/            # Page sections
│   │   ├── Hero.tsx
│   │   ├── TrustedBy.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── Process.tsx
│   │   ├── Portfolio.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Stats.tsx
│   │   ├── FAQ.tsx
│   │   └── Contact.tsx
│   ├── pages/               # Route pages
│   │   ├── Home.tsx
│   │   ├── NotFound.tsx
│   │   └── ThankYou.tsx
│   ├── hooks/               # Custom hooks
│   │   ├── useScrollAnimation.ts
│   │   └── useDarkMode.ts
│   ├── App.tsx              # Root component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── index.html               # HTML entry point
├── tailwind.config.js       # Tailwind configuration
├── vite.config.ts           # Vite configuration
└── package.json
```

## Contact

Victor Haris  
victor@growthminthdigitalspecialist.com  
growthminthdigitalspecialist.com

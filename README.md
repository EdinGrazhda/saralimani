# Sara Limani — Professional Makeup Artist Portfolio

A modern, elegant portfolio website for **Sara Limani**, a professional makeup artist and beauty influencer from Kosovo, known for celebrity and VIP makeup work including Big Brother VIP Kosova.

Built with **React**, **TypeScript**, **Vite**, and **Framer Motion**.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Components](#components)
  - [Navbar](#navbar)
  - [Hero](#hero)
  - [About](#about)
  - [Services](#services)
  - [Portfolio](#portfolio)
  - [Testimonials](#testimonials)
  - [Contact](#contact)
  - [Footer](#footer)
- [Custom Hooks](#custom-hooks)
- [Styling](#styling)
- [Performance Optimizations](#performance-optimizations)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Build & Deployment](#build--deployment)

---

## Overview

This is a single-page application (SPA) serving as a professional portfolio and booking landing page. It showcases Sara Limani's makeup artistry through:

- An animated hero section with custom SVG lemon branding
- A biography section with stats highlights
- A services grid detailing VIP, bridal, editorial, red carpet, special occasion, and masterclass offerings
- A portfolio gallery with lightbox image viewer
- Client testimonials from VIP personalities
- Contact cards linking to email, Instagram, and TikTok

---

## Tech Stack

| Technology    | Version | Purpose                          |
| ------------- | ------- | -------------------------------- |
| React         | 19.2.0  | UI framework                     |
| TypeScript    | 5.9.3   | Static typing                    |
| Vite          | 7.3.1   | Build tool & dev server          |
| Framer Motion | 12.35.0 | Scroll-triggered & UI animations |
| Lucide React  | 0.577.0 | Icon library                     |
| ESLint        | 9.39.1  | Code linting                     |

**Fonts (Google Fonts):**

- **Playfair Display** — elegant serif for headings
- **Montserrat** — clean sans-serif for body text
- **Great Vibes** — decorative script for accents

---

## Project Structure

```
├── index.html                  # Entry HTML with SEO meta tags & font imports
├── vite.config.ts              # Vite configuration with React plugin
├── tsconfig.json               # Root TypeScript config (project references)
├── tsconfig.app.json           # App-level TypeScript settings
├── tsconfig.node.json          # Node/build TypeScript settings
├── eslint.config.js            # ESLint configuration
├── package.json                # Dependencies & scripts
├── public/
│   └── images/                 # Static images (logos, portfolio, client photos)
└── src/
    ├── main.tsx                # React entry point
    ├── App.tsx                 # Root component with lazy loading
    ├── App.css                 # Root/loader styles
    ├── index.css               # Global styles, CSS custom properties, resets
    ├── components/
    │   ├── Navbar.tsx / .css   # Sticky navigation with mobile menu
    │   ├── Hero.tsx / .css     # Full-screen hero with animated SVG
    │   ├── About.tsx / .css    # Bio section with image & stats
    │   ├── Services.tsx / .css # 6-card services grid
    │   ├── Portfolio.tsx / .css# Image gallery with lightbox
    │   ├── Testimonials.tsx / .css # Client testimonial cards
    │   ├── Contact.tsx / .css  # Contact cards (email, social)
    │   └── Footer.tsx / .css   # Footer with links & social
    └── hooks/
        └── useInView.ts        # Intersection Observer hook
```

---

## Components

### Navbar

**File:** `src/components/Navbar.tsx`

A fixed-position navigation bar that:

- Detects scroll position and applies a frosted-glass background on scroll (`navbar--scrolled`)
- Renders desktop navigation links (Home, About, Services, Portfolio, Contact)
- Provides a responsive mobile hamburger menu with animated open/close via Framer Motion `AnimatePresence`
- Smooth-scrolls to anchor sections on link click
- Memoized with `React.memo` for render optimization

### Hero

**File:** `src/components/Hero.tsx`

A full-screen landing section featuring:

- **Animated background particles** — 6 floating CSS-animated particle elements
- **Staggered title animations** — name, subtitle, and tagline fade/slide in sequentially
- **Custom lemon SVG** — inline animated SVG with radial gradients, leaf elements, texture dots, and repeating sparkle animations
- **Surname divider** — decorative `— LIMANI —` layout with lines
- **CTA buttons** — "View My Work" and "Book Now" with smooth-scroll behavior

### About

**File:** `src/components/About.tsx`

A two-column section with:

- **Image column** — Sara's portrait with a decorative gold border overlay
- **Text column** — biography paragraphs detailing career and philosophy
- **Stats row** — animated counters: "500+ Happy Clients", "3 BB VIP Seasons", "100% Dedication"
- Scroll-triggered entrance animations via `useInView`

### Services

**File:** `src/components/Services.tsx`

A responsive 3×2 grid displaying 6 service cards:

| Service           | Icon     | Description                                    |
| ----------------- | -------- | ---------------------------------------------- |
| VIP & Celebrity   | Crown    | TV personalities, Big Brother VIP Kosova stars |
| Bridal Makeup     | Heart    | Timeless bridal looks for the special day      |
| Glam & Editorial  | Sparkles | Bold looks for photoshoots and magazines       |
| Red Carpet        | Star     | Show-stopping glamour for galas and premieres  |
| Special Occasions | Palette  | Celebrations, engagements, milestone events    |
| Masterclass       | Gem      | One-on-one tutorials and group workshops       |

Each card features a Lucide icon, title, description, and hover animation. Cards stagger in on scroll.

### Portfolio

**File:** `src/components/Portfolio.tsx`

A masonry-style image gallery with:

- **6 portfolio items** spanning Glamour and VIP categories
- **Mixed grid sizing** — items use different `grid-row` / `grid-column` spans via CSS classes
- **Hover effects** — grayscale-to-color transition with overlay showing the category label
- **Lightbox** — click any image to open a fullscreen modal with animated entrance/exit; supports keyboard (Enter) and click-outside-to-close
- Accessible: uses `role="button"` and `tabIndex` for keyboard navigation

### Testimonials

**File:** `src/components/Testimonials.tsx`

Three testimonial cards from VIP clients:

- **Aurora Limani** — TV Personality
- **Blerta Parduzi** — VIP / Public Figure
- **Blinera Hysenaj** — Model & Influencer

Each card contains a quote icon, testimonial text, client avatar image, name, and role. Cards animate in with staggered delays on scroll.

### Contact

**File:** `src/components/Contact.tsx`

Three contact method cards:

- **Email** — links to `mailto:ssaralimanii@gmail.com`
- **Instagram** — links to `@saralimani.mua`
- **TikTok** — links to `@saralimani0` (uses a custom SVG icon)

Each card has an icon, title, and value — with hover effects and staggered scroll animations.

### Footer

**File:** `src/components/Footer.tsx`

A multi-column footer with:

- **Brand column** — logo image and tagline
- **Quick Links** — smooth-scroll navigation links to all sections
- **Social Links** — Instagram and Email icons
- **Bottom bar** — dynamic copyright year and "Back to top" button with smooth scroll

---

## Custom Hooks

### `useInView`

**File:** `src/hooks/useInView.ts`

A custom React hook wrapping the **Intersection Observer API** for triggering animations when elements scroll into view.

**Parameters:**

| Option        | Type    | Default | Description                                       |
| ------------- | ------- | ------- | ------------------------------------------------- |
| `threshold`   | number  | `0.1`   | Percentage of element visible to trigger          |
| `rootMargin`  | string  | `"0px"` | Margin around the root for intersection           |
| `triggerOnce` | boolean | `true`  | If true, stops observing after first intersection |

**Returns:** `[ref, inView]` — a ref to attach to the target element, and a boolean indicating visibility.

**Usage:**

```tsx
const [ref, inView] = useInView({ threshold: 0.2 });

return <section ref={ref}>{inView && <AnimatedContent />}</section>;
```

---

## Styling

The project uses **vanilla CSS** with a design system built on **CSS custom properties** defined in `src/index.css`.

### Design Tokens

```css
--color-black: #0a0a0a;
--color-dark: #1a1a1a;
--color-gold: #f4c430;
--color-gold-light: #ffe566;
--color-gold-dark: #d4a810;
--color-white: #ffffff;
--color-cream: #f5f0e8;
--color-text: #e0e0e0;
--color-text-muted: #9a9a9a;

--font-display: "Playfair Display", Georgia, serif;
--font-body: "Montserrat", "Segoe UI", sans-serif;
--font-script: "Great Vibes", cursive;
```

### Key Styling Patterns

- **Fluid typography** via `clamp()` for responsive font sizes without breakpoints
- **Custom scrollbar** styled with gold accent colors
- **Glass-morphism** on the navbar (`backdrop-filter: blur`)
- **Grayscale-to-color** filter transitions on portfolio images
- **Responsive breakpoints** at 768px (tablet) and 480px (mobile)
- **Custom text selection** with gold background
- **Container** class capped at `1200px` with auto margins

---

## Performance Optimizations

- **Code splitting** — Below-the-fold components (About, Services, Portfolio, Contact, Footer) are lazy-loaded via `React.lazy()` + `Suspense`
- **Component memoization** — All components use `React.memo()` to avoid unnecessary re-renders
- **Callback memoization** — Event handlers wrapped in `useCallback` where appropriate
- **Lazy image loading** — All images below the fold use `loading="lazy"`
- **Passive scroll listeners** — Scroll event listeners use `{ passive: true }`
- **Trigger-once animations** — `useInView` hook unobserves elements after first intersection by default
- **Font preconnect** — Google Fonts connections are preconnected in `index.html`

---

## Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x (or yarn/pnpm)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd SaraLimani

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Opens a local dev server (default: `http://localhost:5173`) with hot module replacement.

---

## Available Scripts

| Script    | Command           | Description                          |
| --------- | ----------------- | ------------------------------------ |
| `dev`     | `npm run dev`     | Start Vite dev server with HMR       |
| `build`   | `npm run build`   | TypeScript check + production build  |
| `lint`    | `npm run lint`    | Run ESLint across the project        |
| `preview` | `npm run preview` | Preview the production build locally |

---

## Build & Deployment

```bash
# Build for production
npm run build
```

Output is generated in the `dist/` directory. The site is fully static and can be deployed to any static hosting provider:

- **Vercel** — zero-config deployment for Vite projects
- **Netlify** — set build command to `npm run build` and publish directory to `dist`
- **GitHub Pages** — deploy the `dist` folder
- **Any static host** — serve the `dist` folder with a web server

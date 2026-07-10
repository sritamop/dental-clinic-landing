# Zenith Dental - Premium Dental Clinic Website

A modern, premium, single-page website for a dental clinic built with React, TypeScript, Three.js, and Tailwind CSS. Features a stunning WebGL fluid simulation hero, comprehensive appointment booking form, and elegant scroll-reveal animations.

---

## Features

### Sections
- **Hero** - Full-viewport WebGL animated fluid topographic form with mouse interaction
- **Services** - 6-card grid showcasing dental services with hover effects
- **About/Team** - Two-column layout with animated stat counters
- **Testimonials** - Dark-themed patient reviews with CSS scroll-snap carousel
- **Technology** - 4-card grid highlighting advanced dental technology
- **Contact** - Two-column layout with contact info and appointment form
- **Footer** - 4-column footer with navigation, services, and contact details

### Interactive Elements
- **WebGL Fluid Shader** - Animated 3D surface with fBm noise, responds to mouse movement
- **Scroll-triggered Animations** - GSAP-powered entrance animations for all sections
- **Animated Stat Counters** - Count-up animation for statistics in About section
- **Appointment Form** - Client-side validated booking form with success state
- **Fixed Navigation** - Scroll-aware header with blur backdrop effect
- **Floating Action Button** - Persistent "Book Now" button in bottom-right corner

### Design
- Warm medical-luxury color palette (cream, teal, charcoal)
- Premium typography (Playfair Display + Inter)
- Generous whitespace and elegant spacing
- Mobile-responsive with hamburger menu
- Reduced motion support for accessibility

---

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 19 | UI framework |
| TypeScript | Type safety |
| Vite 7 | Build tool |
| Tailwind CSS 3 | Utility-first styling |
| Three.js | WebGL fluid simulation shader |
| GSAP 3 | Scroll-triggered animations |
| Lucide React | Iconography |

---

## Getting Started

### Prerequisites
- Node.js 20+ and npm

### Installation

```bash
# Clone or extract the project
cd zenith-dental

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Development Server
The dev server runs at `http://localhost:5173` by default.

### Production Build
The production build is output to the `dist/` folder with optimized assets.

---

## Project Structure

```
zenith-dental/
├── public/
│   └── images/
│       ├── hero-fallback.jpg
│       ├── clinic-interior.jpg
│       ├── testimonial-1.jpg
│       ├── testimonial-2.jpg
│       └── testimonial-3.jpg
├── src/
│   ├── components/
│   │   ├── AppointmentForm.tsx    # Booking form with validation
│   │   ├── FloatingActionButton.tsx  # Fixed bottom-right CTA
│   │   ├── Footer.tsx             # Site footer
│   │   ├── Header.tsx             # Fixed navigation header
│   │   ├── LoadingScreen.tsx      # Initial loading overlay
│   │   ├── ScrollReveal.tsx       # GSAP scroll animation wrapper
│   │   ├── SectionHeader.tsx      # Reusable section header
│   │   ├── ServiceCard.tsx        # Service card component
│   │   ├── TechCard.tsx           # Technology card component
│   │   └── TestimonialCard.tsx    # Testimonial card component
│   ├── hooks/
│   │   ├── useReducedMotion.ts    # Detects prefers-reduced-motion
│   │   └── useScrollHeader.ts     # Scroll position for header
│   ├── sections/
│   │   ├── AboutSection.tsx       # Team/about section
│   │   ├── ContactSection.tsx     # Contact info + form
│   │   ├── HeroSection.tsx        # Hero with WebGL shader
│   │   ├── ServicesSection.tsx    # Services grid
│   │   ├── TechnologySection.tsx  # Technology grid
│   │   └── TestimonialsSection.tsx # Testimonials carousel
│   ├── App.tsx                    # Root component
│   ├── App.css                    # Additional styles
│   ├── index.css                  # Global styles + Tailwind
│   └── main.tsx                   # Entry point
├── index.html                     # HTML entry with SEO meta tags
├── tailwind.config.js             # Tailwind configuration
├── vite.config.ts                 # Vite configuration
├── tsconfig.json                  # TypeScript configuration
└── package.json                   # Dependencies
```

---

## Deployment

### GitHub Pages

1. Install `gh-pages`:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/zenith-dental",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Deploy:
```bash
npm run deploy
```

### Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel --prod
```

Or connect your Git repository to Vercel for automatic deployments.

### Netlify

1. Build the project:
```bash
npm run build
```

2. Drag and drop the `dist/` folder to Netlify, or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

---

## Customization Guide

### Changing Clinic Information

Edit the following files to customize for your clinic:

| Element | File(s) | What to Change |
|---------|---------|----------------|
| Clinic Name | Header.tsx, Footer.tsx, index.html | Replace "ZENITH" / "Zenith Dental" |
| Address | ContactSection.tsx, Footer.tsx | Update street address |
| Phone | Header.tsx, ContactSection.tsx, Footer.tsx | Update phone number |
| Email | Footer.tsx | Update email address |
| Hours | ContactSection.tsx | Update operating hours |
| Services | ServicesSection.tsx | Edit service cards array |
| Testimonials | TestimonialsSection.tsx | Edit testimonials array |
| Technology | TechnologySection.tsx | Edit technology cards array |
| Stats | AboutSection.tsx | Update stat values |

### Changing Colors

The color palette is defined in multiple locations:

1. **Tailwind config** (`tailwind.config.js`) - Custom color names
2. **CSS variables** (`src/index.css`) - CSS custom properties
3. **WebGL shader** (`src/sections/HeroSection.tsx`) - `colorPeak`, `colorMid`, `colorBase` uniforms

### Changing Images

Replace files in `public/images/` with your own:
- `hero-fallback.jpg` - Hero fallback background (16:9, 1920x1080+)
- `clinic-interior.jpg` - About section clinic photo (3:4 ratio)
- `testimonial-1.jpg` through `testimonial-3.jpg` - Patient avatars (1:1, 400x400+)

### SEO Meta Tags

Update the `<meta>` tags in `index.html`:
- Title, description, Open Graph, Twitter Cards
- Canonical URL
- Replace `/images/hero-fallback.jpg` with your OG image

---

## SEO Features

- Semantic HTML5 structure (header, nav, main, section, footer)
- Proper heading hierarchy (h1 → h2 → h3)
- Open Graph meta tags for social sharing
- Twitter Card meta tags
- Canonical URL
- Alt text on all images
- Descriptive link text
- Schema.org ready (add JSON-LD script for DentalClinic)

---

## Accessibility

- WCAG 2.2 AA compliant color contrast
- Keyboard navigation support
- Focus states on all interactive elements
- Screen reader labels (sr-only)
- `prefers-reduced-motion` support
- Semantic HTML landmarks
- Form labels associated with inputs
- Alt text on all images

---

## Performance

- Vite-powered build optimization
- Tree-shaking and code splitting
- Image lazy loading below the fold
- WebGL rendering paused when off-screen (IntersectionObserver)
- Font loading with `font-display: swap`
- Hero image preloading
- Gzip compression (249KB JS, 15KB CSS)

---

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Android)

---

## License

This template is provided for commercial and personal use. Images are AI-generated and free to use. Replace with your own photography for production.

---

## Credits

- Fonts: [Google Fonts](https://fonts.google.com/) (Playfair Display, Inter, IBM Plex Mono)
- Icons: [Lucide](https://lucide.dev/)
- WebGL: [Three.js](https://threejs.org/)
- Animations: [GSAP](https://greensock.com/gsap/)

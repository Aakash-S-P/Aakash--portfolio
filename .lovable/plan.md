# Aakash S P — Premium Developer Portfolio

Single-page portfolio at `/` with smooth-scroll sections, sticky glassmorphism navbar, and layered futuristic background. All content is exactly as provided — no invented data, no fake stats.

## Design System

Update `src/styles.css` tokens for a dark navy/near-black theme with blue/cyan/purple gradient accents:
- `--background`: deep navy (`oklch(0.13 0.03 265)`)
- `--foreground`: near-white
- `--primary`: cyan-blue, `--accent`: purple
- Custom tokens: `--gradient-primary` (blue→cyan→purple), `--gradient-text`, `--glow-primary`, `--glass-bg`, `--glass-border`
- Register in `@theme inline`
- Fonts: Inter + Space Grotesk via `<link>` in `__root.tsx` head
- Add keyframes: `fade-up`, `float`, `gradient-shift`, `glow-pulse`, `orb-drift`

## Route & Metadata

- Update `src/routes/__root.tsx` head: title "Aakash S P | Developer Portfolio", full meta description, OG/Twitter tags, Google Fonts `<link>` preconnect + families.
- Keep single-page: replace `src/routes/index.tsx` placeholder with the portfolio.

## Dependencies

Install: `framer-motion`, `react-intersection-observer`. (`lucide-react`, `sonner`, shadcn primitives already present.)

## Component Structure

```
src/components/portfolio/
  BackgroundFX.tsx        # gradient orbs, grid, noise, particles, cursor spotlight
  Navbar.tsx              # floating glass nav, scroll spy, mobile sheet menu
  Hero.tsx                # typed roles, gradient name, profile frame, CTAs, socials
  SectionHeading.tsx      # "01 / ABOUT" label + heading + gradient rule
  About.tsx               # 2-col: image + copy + info cards
  Skills.tsx              # category groups → glass icon cards
  Projects.tsx            # 3 project cards + View All + detail modal
  ProjectModal.tsx        # dialog with full details, ESC-close, scroll-lock
  Achievements.tsx        # 4 animated counter cards
  Education.tsx           # vertical animated timeline
  CodingJourney.tsx       # topic cards + editable stat placeholders
  Contact.tsx             # info cards + validated form (react-hook-form + zod + toast)
  Footer.tsx              # socials, copyright, back-to-top
  data.ts                 # skills[], projects[], education[], achievements[], socials, resumeUrl
  useTypedText.ts         # typing effect hook
  useCountUp.ts           # in-view number animator
```

Section IDs wired for scroll-spy: `home about skills projects achievements education journey contact`.

## Section Details (content verbatim from brief)

- **Hero**: intro, name gradient, typing roles cycle (CS Student / Full-Stack Developer / AI/ML Enthusiast / Java Developer / Machine Learning Enthusiast), paragraph, three CTAs (View Projects → #projects, Download Resume → `/resume.pdf`, Contact Me → #contact), LinkedIn/GitHub/Email icons (placeholder URLs `#`), profile image placeholder with rotating gradient frame + glow, floating tech icons, scroll indicator.
- **About**: two-column; info cards for Degree, College, Graduation 2027, Location, Focus.
- **Skills**: categories exactly as listed; each item = lucide icon + name in glass card grid, staggered reveal. No percentage bars.
- **Projects**: 3 cards (Credit Card Fraud Detection, Digital College ID Card, AI Fire & Smoke Detection) with description, tech tags, highlight, GitHub / Live Demo / View Details buttons (placeholder `#` links); hover tilt + spotlight on desktop only; View All button. View Details opens modal.
- **Achievements**: 4 counter cards (95%, 50%, "<30s" static, 40%) with in-view animation for numeric ones.
- **Education**: 3-item vertical timeline with animated progress line.
- **Coding Journey**: 6 topic cards + 3 editable stat placeholders (values from `data.ts`, blank/"—" until user sets).
- **Contact**: heading, description, info list (name/location/email), Email/LinkedIn/GitHub buttons, glass form with zod validation, submits to a no-op handler that shows success toast (no backend requested).
- **Footer**: "Designed & Built by Aakash S P", socials, © 2026, back-to-top button.

## Interactions & Motion

- Framer Motion for entrance/scroll reveals with `useReducedMotion` guard.
- Sticky navbar shrinks on scroll; active link highlighted via IntersectionObserver.
- Cursor spotlight + project 3D tilt only when `(pointer: fine)` and `!prefers-reduced-motion`; disabled on touch via matchMedia.
- Smooth scroll via `scroll-behavior: smooth` + anchor navigation.

## Assets

- `public/resume.pdf`: placeholder empty file so download button works (user replaces).
- Profile image: generate a neutral abstract avatar placeholder via imagegen into `src/assets/profile.jpg` (portrait, futuristic silhouette) — clearly a placeholder for the user to swap.

## Responsiveness & A11y

- `clamp()` typography, mobile-first grids, hamburger sheet (shadcn Sheet) with body scroll lock.
- Icon-only buttons get `aria-label`; semantic `<main>`, `<section>`, `<nav>`, `<footer>`; visible focus rings; ESC closes modal & mobile menu.
- Reduce particles/blur and disable spotlight below `md`.

## Out of Scope

No backend, no auth, no Lovable Cloud (contact form is client-side only per brief — it says "functional placeholders"). No fake stats, companies, certifications, or invented URLs — placeholders use `#` and are collected in `data.ts` for easy editing.

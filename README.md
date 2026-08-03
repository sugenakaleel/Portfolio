# Sugena Munavara K — Portfolio

A premium, animated developer portfolio built with React, TypeScript, Tailwind CSS and Framer Motion. All content (bio, skills, projects, experience, certifications) is sourced from the resume and lives in one editable file: `src/constants/data.ts`.

## Tech stack

- **React 18 + Vite** — fast dev server and build
- **TypeScript** — type-safe components and data models
- **Tailwind CSS** — utility-first styling, custom design tokens (colors, animations, shadows) in `tailwind.config.js`
- **Framer Motion** — page-load sequence, scroll reveals, hover/tap micro-interactions, layout animations
- **lucide-react** — icon set
- **EmailJS** (`@emailjs/browser`) — contact form email delivery, no backend required
- **react-router-dom** — installed and ready if you want to split sections into routes later (the site currently ships as a single scrolling page with anchor navigation, which is the standard, recruiter-friendly pattern for portfolios)

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`). The site hot-reloads as you edit.

To build for production:

```bash
npm run build
npm run preview   # serve the production build locally to sanity-check it
```

## Project structure

```
src/
  components/       All UI sections and reusable pieces
    AmbientBackground.tsx   Canvas particles + gradient blobs + grid
    CursorGlow.tsx          Desktop-only glow that follows the pointer
    PageLoader.tsx          Brief branded load screen
    Navbar.tsx               Glass navbar, scrollspy, mobile menu, dark toggle
    Hero.tsx                 Typing animation, CTAs, floating tech pills
    About.tsx                 Bio, strengths grid, education timeline
    Skills.tsx                 Categorized skill cards with animated bars
    Projects.tsx / ProjectModal.tsx   Project cards + full-detail modal
    Experience.tsx             Vertical internship timeline
    Certifications.tsx         Certificate badge cards
    Achievements.tsx           Animated stat counters
    Resume.tsx                 Embedded PDF preview + download
    Contact.tsx                 Validated form wired to EmailJS
    Footer.tsx / BackToTop.tsx
    MagneticButton.tsx / SectionHeading.tsx   Small reusable primitives
  constants/
    data.ts           <-- EDIT THIS to update any content on the site
  hooks/
    useActiveSection.ts   Scrollspy for the navbar
    useScrollProgress.ts  Top progress bar
    useCountUp.ts          Animated number counters
  utils/
    icons.ts           Maps icon name strings (from data.ts) to lucide components
  App.tsx / main.tsx / index.css
public/
  Sugena_Munavara_K_Resume.pdf   Downloadable/previewable resume
  favicon.svg
  robots.txt
```

## Editing content

Everything text-based — name, roles, bio, education, skills, the three projects, the Tunai internship, certifications, achievements, and social links — lives in **`src/constants/data.ts`**. Change it there and it updates everywhere it's used (nav, hero, footer, etc. all read from the same source).

To swap the resume file, replace `public/Sugena_Munavara_K_Resume.pdf` with your updated PDF (keep the same filename, or update `PROFILE.resumeFile` / `resumeFileName` in `data.ts`).

## Setting up the contact form (EmailJS)

The form in `src/components/Contact.tsx` is fully built (validation, loading state, success/error states) but needs your EmailJS credentials to actually send mail:

1. Create a free account at [emailjs.com](https://www.emailjs.com/).
2. Add an Email Service (e.g. Gmail) and note the **Service ID**.
3. Create an Email Template with variables `from_name`, `from_email`, `subject`, `message`, `to_email`, and note the **Template ID**.
4. Copy your **Public Key** from Account → API Keys.
5. Open `src/components/Contact.tsx` and replace:
   ```ts
   const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
   const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
   const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
   ```
   with your real values.

Until you do this, the form will validate correctly but show the error state on submit — swap in real credentials and it works end-to-end with no backend.

## Deployment

### Vercel (recommended, zero config)
1. Push this project to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Framework preset: **Vite**. Build command `npm run build`, output directory `dist` (Vercel detects this automatically).
4. Deploy — you'll get a live URL in under a minute.

### Netlify
1. Push to GitHub.
2. [app.netlify.com/start](https://app.netlify.com/start) → import the repo.
3. Build command: `npm run build`, publish directory: `dist`.

### GitHub Pages
1. `npm install -D gh-pages`
2. Add to `package.json` scripts: `"deploy": "gh-pages -d dist"`
3. Set `base: '/<your-repo-name>/'` in `vite.config.ts`.
4. `npm run build && npm run deploy`

## Accessibility & performance notes

- Respects `prefers-reduced-motion` (ambient particles, cursor glow, and global CSS transitions all check for it).
- Visible focus rings via `:focus-visible`.
- Semantic landmarks (`header`, `main`, `footer`, `section` with `id`s) and `aria-label`s on icon-only buttons.
- The EmailJS SDK is dynamically imported on form submit, not bundled into the initial page load.
- Vite's Rollup config manually chunks `react`/`react-dom`/`react-router-dom` and `framer-motion` for better caching.

## Customizing the design

Color tokens, font families, shadows, and custom animations are all defined in `tailwind.config.js` under `theme.extend`. The palette (`bg`, `primary`, `secondary`, `accent`, `success`, `text`, `muted`) is used consistently across every component — change the hex values there to re-theme the whole site.

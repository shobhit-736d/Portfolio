# Shobhit Yadav — Personal Portfolio

Editorial-style personal portfolio built with React 19, Vite, TypeScript, Tailwind CSS v4, Framer Motion, and Lucide React.

## Scripts

```bash
npm run dev        # Start local development server
npm run typecheck  # Run TypeScript type check
npm run build      # Type-check and build for production
npm run preview    # Preview the production build locally
```

## Configuration Checklist Before Publishing

All portfolio content lives under `src/data/` so updates never require editing layout components:

1. **Contact Form Email Service**
   Copy `.env.example` to `.env` and set `VITE_FORMSPREE_ENDPOINT` to your Formspree form ID or full endpoint URL. Without it, the form validates inputs and opens a pre-filled `mailto:` draft.
2. **LinkedIn Profile URL**
   Double-check the LinkedIn handle in `src/data/personal.ts` (`socials`) and `index.html` (`sameAs`) before launching, as older portfolio material listed a different profile URL.
3. **Availability Status**
   Update `availability` in `src/data/personal.ts` (or set `VITE_AVAILABILITY_ACTIVE` and `VITE_AVAILABILITY_TEXT` in `.env`) to reflect your real-time availability.
4. **Employment Dates**
   Add verified employment periods in `src/data/experience.ts` (`period?: string`). No durations are invented.
5. **Project Links & Screenshots**
   Add live demo URLs, GitHub repository URLs, and optional real screenshots in `src/data/projects.ts`.
6. **Portrait Photo**
   Place your real portrait image in `public/images/` and set `portraitUrl` in `src/data/personal.ts`. Leave it empty to display the editorial `SY` monogram composition.
7. **Resume PDF**
   A clean starter resume PDF built strictly from verified portfolio details is located at `public/Shobhit_Yadav_Resume.pdf`. Replace it anytime with your latest formatted copy.
8. **Canonical Domain**
   Update `https://shobhityadav.dev` in `index.html`, `public/robots.txt`, and `public/sitemap.xml` once your final domain is live.

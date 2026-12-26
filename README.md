<div align="center">

# Shobhit Yadav

**Full Stack / MERN Stack Developer — Personal Portfolio**

*Designed with intention. Built with code.*

[![Live Portfolio](https://img.shields.io/badge/Live-Portfolio-52634F?style=flat-square&logo=vercel&logoColor=F4F0E7)](https://shobhit-yadav-portfolio-736d.vercel.app/)
[![React 19](https://img.shields.io/badge/React-19-252821?style=flat-square&logo=react&logoColor=F4F0E7)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-252821?style=flat-square&logo=typescript&logoColor=F4F0E7)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-252821?style=flat-square&logo=vite&logoColor=F4F0E7)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-52634F?style=flat-square&logo=tailwindcss&logoColor=F4F0E7)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-B96E50?style=flat-square&logo=framer&logoColor=F4F0E7)](https://www.framer.com/motion/)

[View Live Site](https://shobhit-yadav-portfolio-736d.vercel.app/) · [Resume PDF](public/Shobhit_Yadav_Resume.pdf) · [GitHub](https://github.com/shobhit-736d) · [LinkedIn](https://www.linkedin.com/in/shobhityadav-736d)

</div>

---

## Overview

A warm, editorial-style developer portfolio built to feel deliberate, readable, and human-crafted rather than template-driven. All portfolio content is cleanly separated under `src/data/` so updates never require editing layout components.

### Highlights

- **Intentional Visual Identity** — Dark editorial default theme (`#20221F`) paired with muted olive green (`#A9B89C`) and terracotta (`#C98265`) accents, plus a persistent light mode toggle.
- **Refined Typography System** — `Space Grotesk` display headings, `Manrope` body & UI, `IBM Plex Mono` metadata/indices, and selective `Instrument Serif italic` accents.
- **Motion with Restraint** — Scroll-progress hairline, gliding active nav indicator, calm viewport reveals, and full `prefers-reduced-motion` support.
- **Accessible & Responsive** — Semantic HTML landmarks, keyboard skip link, modal focus trapping, `aria-labelledby` wiring, 44px mobile touch targets, and fluid layouts from `360px` to `1920px`.
- **Direct Contact Delivery** — Validated form with honeypot spam protection sending straight to email via [FormSubmit](https://formsubmit.co) (zero API keys required), with optional Formspree override via `.env`.
- **Performance & SEO** — Preloaded hero portrait, lazy-loaded showcases with explicit dimensions (zero CLS), split vendor/motion/icon bundles, Open Graph/Twitter metadata, `robots.txt`, `sitemap.xml`, and `Person` JSON-LD.

---

## Featured Projects

| # | Project | Category | Links |
| :---: | :--- | :--- | :--- |
| **01** | **SeekhSetu** | EdTech / Learning Platform | [Live Demo](https://seekhsetu-h7j4.onrender.com/) · [Source](https://github.com/shobhit-736d/SeekhSetu) |
| **02** | **RastraManthan** | Digital Media / Full Stack | [Live Demo](https://rastramanthan.onrender.com/) · [Source](https://github.com/shobhit-736d/RastraManthan) |
| **03** | **FlowPilot** | AI / Workflow Automation | Case study in portfolio |

<table>
  <tr>
    <td width="50%">
      <img src="public/images/seekhsetu-showcase.jpg" alt="SeekhSetu — Placement and Interview Preparation Platform" />
      <p align="center"><sub><b>01 / SeekhSetu</b> — 30-day roadmap, coding challenges, flashcards &amp; focus analytics</sub></p>
    </td>
    <td width="50%">
      <img src="public/images/rastramanthan-showcase.jpg" alt="RastraManthan — Bilingual Hindi and English Digital News Platform" />
      <p align="center"><sub><b>02 / RastraManthan</b> — Hindi &amp; English publishing, editorial CMS &amp; SEO sitemaps</sub></p>
    </td>
  </tr>
</table>

---

## Design System

### Color Palette

| Token | Dark (Default) | Light | Role |
| :--- | :---: | :---: | :--- |
| Background | `#20221F` | `#F4F0E7` | Primary canvas |
| Surface | `#2B2E29` | `#EAE5DA` | Cards, panels & secondary bands |
| Text | `#F4F0E7` | `#252821` | Primary foreground |
| Accent | `#A9B89C` | `#52634F` | Muted olive green interactive accent |
| Highlight | `#C98265` | `#B96E50` | Terracotta numbers & subtle accents |
| Border | `#3B3F38` | `#D8D2C6` | Architectural hairlines |

### Typography

| Role | Font Family | Weights |
| :--- | :--- | :--- |
| Headings, brand, project titles | **Space Grotesk** | `500`, `600`, `700` |
| Body, navigation, buttons, UI | **Manrope** | `400`, `500`, `600`, `700` |
| Indices, dates, tags, metadata | **IBM Plex Mono** | `400`, `500` |
| Selective expressive phrases | **Instrument Serif** | `400 italic` |

---

## Project Structure

```text
portfolio/
├── public/
│   ├── images/
│   │   ├── shobhit-portrait.jpg
│   │   ├── seekhsetu-showcase.jpg
│   │   └── rastramanthan-showcase.jpg
│   ├── Shobhit_Yadav_Resume.pdf
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── layout/          # Footer
│   │   ├── navigation/      # Sticky navbar, scroll progress & mobile drawer
│   │   ├── sections/        # Hero, About, Experience, Work, Expertise, Background, Contact
│   │   └── ui/              # Button, Reveal, SectionHeader, Tag, ProjectPreview, Modal
│   ├── data/                # Editable portfolio content (personal, experience, projects, skills, education)
│   ├── hooks/               # useTheme, useActiveSection
│   ├── lib/                 # motion curves, contact form validation
│   ├── styles/              # Tailwind v4 design tokens & utility rules
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── vite.config.ts
└── tsconfig.json
```

---

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/shobhit-736d/Portfolio.git
cd Portfolio

# 2. Install dependencies
npm install

# 3. Start local dev server
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server |
| `npm run typecheck` | Run TypeScript checks (`tsc --noEmit`) |
| `npm run build` | Type-check and build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Customization & Environment Variables

All editable content lives under `src/data/`:

- **`src/data/personal.ts`** — Intro copy, portrait photo, social profiles, resume link, and contact details.
- **`src/data/experience.ts`** — Career roles, responsibilities, tech tags, and optional verified dates.
- **`src/data/projects.ts`** — Project order, descriptions, highlights, screenshots, live URLs, and GitHub links.
- **`src/data/skills.ts`** — Grouped expertise lists.
- **`src/data/education.ts`** — Education timeline and achievements.

Optional environment variables (see [.env.example](.env.example)):

```env
# Override default FormSubmit delivery with a Formspree form ID or URL
VITE_FORMSPREE_ENDPOINT=

# Optional canonical domain
VITE_SITE_URL=https://shobhit-yadav-portfolio-736d.vercel.app

# Optional Hero availability badge (hidden when unset)
# VITE_AVAILABILITY_TEXT=Open to opportunities
# VITE_AVAILABILITY_ACTIVE=true
```

> **Note:** On the first contact form submission from your deployed domain, FormSubmit sends a single one-time activation email to `shobhit736d@gmail.com`. Click the activation link once and all future submissions arrive directly in your inbox.

---

## Contact

- **Email:** [shobhit736d@gmail.com](mailto:shobhit736d@gmail.com)
- **GitHub:** [@shobhit-736d](https://github.com/shobhit-736d)
- **LinkedIn:** [shobhityadav-736d](https://www.linkedin.com/in/shobhityadav-736d)

<div align="center">

<sub>Built by Shobhit Yadav · © 2026</sub>

</div>

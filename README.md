# Harry Bosco Denis portfolio

Single-page personal portfolio built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and Framer Motion.

Live site: [https://my-portfolio-five-wine-82.vercel.app](https://my-portfolio-five-wine-82.vercel.app)

## Overview

The site lists:

- Education history, coursework, and honors
- Software projects with links to repositories, live deployments, and Devpost entries
- Technical skills grouped by category
- Work and student leadership roles
- Direct contact links and a Formspree contact form

## Tech stack

- Next.js 16 (App Router, Turbopack)
- React 19
- TypeScript 5
- Tailwind CSS v4
- Framer Motion 11
- Vercel Analytics
- Formspree

## Project structure

```text
my-portfolio/
├── .agents/
│   ├── THIRD_PARTY_LICENSES.md
│   └── skills/
├── src/
│   ├── app/
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── Activities.tsx
│   │   ├── Contact.tsx
│   │   ├── ContactForm.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── MotionProvider.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectsGrid.tsx
│   │   ├── Reveal.tsx
│   │   └── Skills.tsx
│   ├── config/
│   │   └── site.ts
│   ├── data/
│   │   └── portfolioData.ts
│   └── lib/
│       └── formatUrl.ts
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

Regenerate the source listing with `Get-ChildItem -Recurse -File src | Select-Object -ExpandProperty FullName`.

## Prerequisites

- Node.js 20.9 or later
- npm

## Local development

Install dependencies and start the development server.

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Scripts

```bash
npm run dev     # Start the development server
npm run build   # Build the production app
npm run start   # Serve the production build
npm run lint    # Run ESLint across the repository
```

## Configuration

- Site metadata, canonical URL, navigation links, design credit, and the Formspree endpoint live in `src/config/site.ts`.
- Set `NEXT_PUBLIC_FORMSPREE_ENDPOINT` to override the default Formspree form URL per environment.
- Content (bio, contact details, education, projects, extracurriculars, and skills) lives in `src/data/portfolioData.ts`.
- Static sections render as Server Components. Client interactivity is isolated to `Navbar.tsx`, `ContactForm.tsx`, `Reveal.tsx`, and `MotionProvider.tsx`.

## Deployment

Push changes to GitHub and deploy with Vercel using the default Next.js build settings. Set `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in Vercel if you rotate the form endpoint.

## Maintenance

- Add `websiteUrl`, `githubUrl`, `devpostUrl`, or `demoUrl` to any entry in `projectsData` inside `src/data/portfolioData.ts` to render the matching link on its card.
- Keep `siteConfig.siteUrl` in `src/config/site.ts` aligned with your active production domain. That value drives `metadataBase`, `robots.txt`, and `sitemap.xml`.
- Workspace agent skills live in `.agents/skills/` and are adapted from `cursor/plugins` (`pstack`, MIT license).

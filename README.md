# Akash Vishwakarma — Portfolio

My personal portfolio site. It shows projects I've built and deployed, what I'm working on now, and how to get in touch.

**Live:** https://akash7yt.vercel.app

## Stack

- [Astro](https://astro.build) for the static site, with React islands for the interactive parts
- [HeroUI v3](https://heroui.com) components on [Tailwind CSS v4](https://tailwindcss.com)
- Geist and Geist Mono fonts, Gravity UI icons
- Deployed on Vercel

## Getting started

You need a recent Node.js LTS release and npm.

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:4321.

## Scripts

| Command           | What it does                               |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Start the local dev server                 |
| `npm run build`   | Build the production site into `dist/`     |
| `npm run preview` | Serve the built site locally               |
| `npm run check`   | Run Astro's type and template checks       |

## Editing content

All of the site’s text lives in [`src/data/site.ts`](src/data/site.ts): my details, social links, featured projects, the project index, education and tools. To update the site, edit that file. You don't need to touch the components.

Project screenshots are in [`src/assets/`](src/assets/). Each featured project uses two images: a full view (`<id>.webp`) and a close-up (`<id>-detail.webp`).

Each project in the index has one of four statuses: **Live**, **In progress**, **Practice** or **Delivered**.

## Project structure

```
src/
├── assets/        Project screenshots
├── components/    Page sections (Hero, Work, ProjectIndex, About, Contact)
│                  and React islands (ThemeToggle, CopyEmail, ProjectShot)
├── data/site.ts   All site content
├── layouts/       Base HTML layout
├── pages/         index.astro (home) and resume.astro (printable résumé)
└── styles/        Global CSS and design tokens
```

## Design notes

- [`PRODUCT.md`](PRODUCT.md) covers who the site is for, what it should do, and the rules for content.
- [`DESIGN.md`](DESIGN.md) documents the visual system: colours, type scale and components, in light and dark themes.

## Contact

- Email: avivishwakarma7yt@gmail.com
- GitHub: [@avi7yt](https://github.com/avi7yt)
- LinkedIn: [Avi Vishwakarma](https://www.linkedin.com/in/avi-vishwakarma-b75350352)

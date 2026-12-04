# ShuleBomba Docs

Documentation website for **ShuleBomba**, an offline-first class management app for teachers. The site explains how the Android app works, from adding a class and taking attendance to building academic records and exporting reports.

- Live site: <https://stevengiki201.github.io/shulebomba-docs/>
- Android app: <https://play.google.com/store/apps/details?id=app.ShuleBomba.com>
- GitHub: <https://github.com/stevengiki201>
- LinkedIn: <https://www.linkedin.com/in/steven-giki-704334399/>
- Developer: **Steven Fabian Giki**

This repository contains the documentation site, not the Android app source code.

## What the site covers

- **Home**: a docs-style overview of ShuleBomba.
- **Features**: the offline workflow, screenshots and grade behaviour.
- **How It Works**: the full eight-step term workflow.
- **User Guide**: setup, classes, students, attendance, tests, records and exports.
- **Attendance**, **Student Management**, **Academic Records**: focused guides for each workflow.
- **Downloads**: Android install details and Google Play metadata.
- **About**, **Contact**, **Privacy**, **FAQ**: project, support and data-handling information.

## Tech stack

- [Expo](https://expo.dev) SDK 58 with [Expo Router](https://docs.expo.dev/router/introduction/)
- React Native Web and TypeScript
- `react-native-svg` with Lucide icons
- Static web export and a post-export script for GitHub Pages metadata

## Requirements

- Node.js 20 or newer
- npm 10 or newer
- A modern browser for local preview

## Getting started

```bash
npm install
npm run web
```

`npm run web` starts the Expo web dev server. You can also run `npm start` and choose a platform from the Expo terminal UI.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run start` | Start the Expo development server. |
| `npm run web` | Start the site in web mode. |
| `npm run lint` | Run Expo ESLint checks. |
| `npm run typecheck` | Run TypeScript without emitting files. |
| `npm run check` | Run typecheck and lint together. |
| `npm run export:web` | Build the static web export into `dist/`. |
| `npm run seo:static` | Post-process `dist/` for static SEO and GitHub Pages. |
| `npm run shots:map` | Regenerate screenshot asset mappings. |
| `npm run shots:optimize` | Optimise raw screenshots for the web. |

Before sharing a change, run:

```bash
npm run check
npm run export:web
npm run seo:static
```

## Project structure

```text
src/
  app/                 Expo Router screens and page-level content
  components/layout/   Header and footer
  components/ui/       Reusable docs UI: buttons, callouts, screenshots, accordion
  content/             Site metadata, navigation, features, FAQ and workflow data
  constants/           Theme tokens, breakpoints and layout widths
  context/             Theme provider
  hooks/               Window-width helpers
assets/
  images/              App icon and static images
  screenshots/         App screenshots used by the guides
scripts/               Static export, SEO and screenshot tooling
```

## Editing content

- **Site metadata and links**: `src/content/site.ts` holds the site name, version, Play Store URL, GitHub URL, LinkedIn URL, navigation and footer groups.
- **Features, FAQ and workflow copy**: edit `src/content/features.ts`, `src/content/faq.ts` and `src/content/workflow.ts`.
- **User guide sections**: edit `src/app/user-guide.tsx` and `src/components/ui/guide-section.tsx`.
- **Page copy**: each route lives in `src/app/` with its own styles.
- **Screenshots**: add files under `assets/screenshots/` and update the screenshot mapping in `src/content/screenshots.ts`.

## Build and deployment

The site is exported as static HTML for GitHub Pages:

```bash
npm run export:web
npm run seo:static
```

The Expo web export writes to `dist/`. The post-export script:

- injects page metadata and social tags,
- creates nested `index.html` files for extensionless routes,
- generates `404.html` and `_sitemap/index.html`,
- keeps the GitHub Pages base path at `/shulebomba-docs`.

Deploy the contents of `dist/` to the GitHub Pages target for this repository. The site is configured for the base path `/shulebomba-docs`, so local URLs look like `http://localhost:8081/shulebomba-docs/`.

## Design notes

- Hybrid typography: monospace for headings, navigation and metadata; Inter for body text.
- White theme only, with neutral borders and a subtle off-white section background.
- No left sidebar. Navigation stays in the top header, with an in-page guide index on the user guide.
- Layout uses a 960px outer width and a 720px reading column.
- The real ShuleBomba app icon is used for branding.

## Links

- Live documentation: <https://stevengiki201.github.io/shulebomba-docs/>
- Google Play: <https://play.google.com/store/apps/details?id=app.ShuleBomba.com>
- GitHub: <https://github.com/stevengiki201>
- Documentation repository: <https://github.com/stevengiki201/shulebomba-docs>
- Report a docs issue: <https://github.com/stevengiki201/shulebomba-docs/issues>
- LinkedIn: <https://www.linkedin.com/in/steven-giki-704334399/>

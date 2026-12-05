# ShuleBomba Docs

Documentation website for **ShuleBomba**, an offline-first class management app for teachers. The site explains how the Android app works, from adding a class and taking attendance to building academic records and exporting reports.

- Live site: <https://stevengiki201.github.io/shulebomba-docs/>
- Android app: <https://play.google.com/store/apps/details?id=app.ShuleBomba.com>
- GitHub: <https://github.com/stevengiki201>
- LinkedIn: <https://www.linkedin.com/in/steven-giki-704334399/>
- Developer: **Steven Fabian Giki**

This repository contains the documentation site, not the Android app source code.

## What the site covers

- [Home](https://stevengiki201.github.io/shulebomba-docs/): a docs-style overview of ShuleBomba.
- [Features](https://stevengiki201.github.io/shulebomba-docs/features/): the offline workflow, screenshots and grade behaviour.
- [How It Works](https://stevengiki201.github.io/shulebomba-docs/how-it-works/): the full eight-step term workflow.
- [User Guide](https://stevengiki201.github.io/shulebomba-docs/user-guide/): setup, classes, students, attendance, tests, records and exports.
- [Attendance](https://stevengiki201.github.io/shulebomba-docs/attendance/), [Student Management](https://stevengiki201.github.io/shulebomba-docs/student-management/), [Academic Records](https://stevengiki201.github.io/shulebomba-docs/academic-records/): focused guides for each workflow.
- [Downloads](https://stevengiki201.github.io/shulebomba-docs/downloads/): Android install details and Google Play metadata.
- [About](https://stevengiki201.github.io/shulebomba-docs/about/), [Contact](https://stevengiki201.github.io/shulebomba-docs/contact/), [Privacy](https://stevengiki201.github.io/shulebomba-docs/privacy/), [FAQ](https://stevengiki201.github.io/shulebomba-docs/faq/): project, support and data-handling information.

## Get started

The site labels this section **Start here**. These are the first steps:

1. **Get the app** — Download ShuleBomba from [Google Play](https://play.google.com/store/apps/details?id=app.ShuleBomba.com).
2. **Set up your first class** — Create a teacher profile, add a class and build the student list.
3. **Take attendance** — Mark a class, save the rollcall and export the record.
4. **Build academic records** — Record test scores, calculate positions and generate reports.

## User guide

### Getting started

**Set up your profile**

- Open **Settings** from the bottom navigation or the class menu.
- Choose **My Profile** to edit the username and school name.
- Save the changes so they appear on the home screen and reports.
- Your account password protects edits to saved attendance records.

**Add a class**

- From the home screen, tap the add action to create a class.
- Enter a clear class name, such as `Form one A`.
- Choose **O-Level** or **A-Level** for the class.
- Save the class and it appears on the home screen with a student count.

**Add or import students**

- Open a class and choose **Add Student**.
- Enter the full name, sex and registration number, then save.
- To import a class, download the Excel template from the add-student screen.
- Fill in the `Full Name`, `Sex` and `Registration No` columns, then import the file.
- Blank names are skipped, and duplicate registration numbers are ignored.

### Daily use

**Take attendance**

- Open the class and choose **Attendance**.
- Select the date you are marking.
- Tap each student row to cycle through present, absent and sick.
- Check the counts before saving the rollcall.

**Save and review rollcall**

- Tap **Save Attendance** when the rollcall is complete.
- Confirm the save in the dialog.
- Saved status controls become read-only.
- Open **Saved Attendance** to review a date or see the list of saved dates.
- If a correction is needed, unlock the record with your account password within the edit window.

**Add tests and scores**

- Open the class and choose **Add Test** or **Test Scores**.
- Choose the subject and give the test a name.
- Enter a mark for each student.
- Save the scores, then reopen **Test Score** to review the table.

**Create academic records**

- Open the class and choose **Academic Records**.
- Start a new record and select the test scores to include.
- Name the record and arrange the columns if needed.
- Preview the totals, averages and positions.
- Save the record so it appears in the academic records list.

### Reports and settings

**Understand grades**

- Open **Settings → Grade System** to see the bands used by the app.
- O-Level and A-Level classes use different scales.
- Totals, averages and positions use the marks from the selected tests.
- Check the grade table before publishing or printing a class report.

**Export reports**

- Open the class menu and choose **Export Attendance**.
- Select the date range for the report.
- Choose **PDF** for printing, **Excel** for a spreadsheet, or **Word** for an editable document.
- Save or share the exported file to a location you trust.

**Change preferences**

- Open **Settings → App preference**.
- Choose light, dark or follow the system setting.
- Return to the home screen to see the change.

**Manage classes and profile**

- Open **Settings → Manage Classes** to see every class.
- Open a class to update its details or subjects.
- Use **My Profile** to update the username and school name.
- Deleting a class removes its local records, so export anything you need first.

**Protect your data**

- Export attendance and academic records regularly.
- Keep exported files in a safe folder or share them with your school archive.
- Clearing app storage or uninstalling the app removes local records.
- Keep your account password private because it unlocks saved-record edits.

> ShuleBomba is local-first. There is no server copy to recover from. If the phone is lost, reset or the app is uninstalled, only exported files remain.

## Tech stack

- [Expo](https://expo.dev) SDK 58 with [Expo Router](https://docs.expo.dev/router/introduction/)
- React Native Web and TypeScript
- `react-native-svg` with Lucide icons
- Static web export and a post-export script for GitHub Pages metadata

## Requirements

- Node.js 20 or newer
- npm 10 or newer
- A modern browser for local preview

## Development setup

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
- generates `404.html`, `sitemap.xml`, `sitemap-index.xml` and `_sitemap/index.html`,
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

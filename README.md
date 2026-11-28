# Ray Li — Portfolio

A local React + TypeScript + Vite portfolio using React Router and plain CSS.
Includes Ray’s background, skills, internship experience, AI research, project case
study, and supplied resume. The shared navigation uses a React Bits RubberSegment
adaptation with Motion, and page changes use a short CSS transition.

## Development

Use Node.js 22.12+ (Node.js 22 LTS recommended).

```sh
npm install
npm run dev
```

```sh
npm run build   # Type-check and create the production bundle in dist/
npm run preview # Serve the production bundle locally
```

## Architecture

```text
src/
  app/App.tsx              Route definitions
  layouts/SiteLayout.tsx   Shared header, navigation, avatar, Outlet, and footer
  components/              Cards, tags, headings, timeline, case-study UI, contact links
  data/portfolio.ts        Shared skills, project information, and contact/resume URLs
  pages/                   One component per top-level route
    projects/              Individual project detail pages
  styles/global.css        Neutral styles, CSS variables, and responsive layouts
  main.tsx                 React entry point and BrowserRouter
public/resume.pdf          User-supplied resume, available for preview and download
public/resume-preview.png  First-page preview rendered from the actual PDF
```

`BrowserRouter` is mounted once in `main.tsx`. All routes share a single layout
route in `App.tsx`. The layout renders the active page through `Outlet`, while
`Link` handles internal navigation without full-page reloads. Navigation assigns
`aria-current` and an active class to the current section. Page changes reset scroll
and focus the main content for keyboard and screen reader navigation.

`PortfolioAvatar` stays mounted outside `Outlet`. The route map in
`src/components/avatar/avatarStates.ts` selects the outfit, prop, and idle pose.
`AvatarPerformance` handles entrances and reactions, and `useAvatarPosition`
stores the viewport-relative position after a move. Drag with a mouse or touch,
or focus the avatar and use the arrow keys. Press Home to restore the default dock.

On smaller screens, the avatar docks below the floating navigation.
Links support keyboard navigation, and the active thumb can be dragged to another
section. The track and page transition respect the system reduced-motion preference.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Me and Technical Skills |
| `/experience` | Work Experience |
| `/research` | AI Research |
| `/projects` | Software Projects |
| `/projects/peterparker` | PeterParker details |
| `/projects/supercrawler` | SuperCrawler internship case study (legacy URL) |
| `/resume` | Resume |

SuperCrawler belongs to the 1 Up Park internship, not the independent project
gallery. Its existing URL is preserved; it links back to Experience and highlights
Experience in the navigation. PeterParker is the project gallery entry.

## Updating content

- Shared skills, contact information, and PeterParker summary: `src/data/portfolio.ts`.
- Replace `public/resume.pdf` to update the PDF download. Regenerate its first-page
  preview with `pdftoppm -f 1 -singlefile -scale-to 1800 -png public/resume.pdf public/resume-preview`
  (Poppler is a development tool only; the site has no PDF-viewer dependency).
- Page-specific copy: the corresponding file in `src/pages/`.
- Shared case-study shell: `src/components/ProjectDetails.tsx`.
- Colors, spacing, surfaces, and responsive rules: `src/styles/global.css`.

## Content still needed

- PeterParker: actual screenshots, confirmed demo link or recording, engineering
  decisions, challenges, and any additional measured outcomes.
- 1 Up Park / SuperCrawler: detailed pipeline and deployment diagrams, approved
  screenshots or walkthroughs, and any additional measured outcomes.
  A public repository link is only needed if one is available.
- AlgoVerse research: full experiment protocol, dataset identifiers, model/monitor
  names and configurations, library/compute details, supporting plots and artifacts,
  and a paper/write-up link if available. No additional publications or affiliations
  are claimed.

Missing details are explicitly labeled on the site rather than presented as facts.
The supplied resume is the source for detailed internship contributions,
PeterParker implementation details, and the reported research methodology/results.
The research table presents its budget/detection trade-off without claiming results
outside the documented setting. No extra projects or research entries were added.
The resume is the provided document; no resume text was fabricated or regenerated.
The inline preview is an image rendered from the actual PDF, which avoids blank
native PDF plugins in embedded browsers. The original PDF is linked for accessible
text, full-size viewing, and downloading.

For future static hosting, configure the host to serve `index.html` for application
routes so direct visits and refreshes at nested URLs work. Vite handles this during
local development and preview. Hosting and deployment are outside this foundation.

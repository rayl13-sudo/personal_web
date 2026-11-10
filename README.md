# Student portfolio foundation

A local React + TypeScript + Vite portfolio using React Router and plain CSS.
Content is intentionally placeholder-only; no avatar behavior or animations are implemented.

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
  layouts/SiteLayout.tsx   Shared header, navigation, avatar slot, and Outlet
  components/              Reusable navigation, content, and project UI
  pages/                   One component per top-level route
    projects/              Individual project detail pages
  styles/global.css        Neutral styles, CSS variables, and responsive layouts
  main.tsx                 React entry point and BrowserRouter
```

`BrowserRouter` is mounted once in `main.tsx`. All routes share a single layout
route in `App.tsx`. The layout renders the active page through `Outlet`, while
`Link` and `NavLink` handle internal navigation without full-page reloads.

The top-right `AvatarSlot` lives in the shared layout, outside `Outlet`. A future
interactive avatar can own its state there and stay mounted across page changes.
Keep it outside route page components and avoid keying the layout by pathname.

The navigation wraps below the identity/avatar row on smaller screens. Content
columns collapse to one column on mobile. CSS variables provide a small starting
point for the future theme without adding a styling dependency.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Me and Technical Skills |
| `/experience` | Work Experience |
| `/research` | AI Research |
| `/projects` | Software Projects |
| `/projects/peterparker` | PeterParker details |
| `/projects/supercrawler` | SuperCrawler details |
| `/resume` | Resume |

Replace `Your Name` in the layout and Home page when adding personal content.
Add real content to the page components and shared project details as needed.

For future static hosting, configure the host to serve `index.html` for application
routes so direct visits and refreshes at nested URLs work. Vite handles this during
local development and preview. Hosting and deployment are outside this foundation.

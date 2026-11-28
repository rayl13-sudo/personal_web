import { lazy, Suspense } from 'react'
import { Link } from 'react-router'
import './ProjectsPage.css'

const ProjectsExhibition = lazy(() => import('./ProjectsExhibition'))

export function ProjectsPage() {
  return (
    <div className="projects-room">
      <header className="projects-room__intro page-header--project">
        <div>
          <p className="eyebrow">Selected work</p>
          <h1>Software <span>Projects</span></h1>
        </div>
        <p className="projects-room__description">Applications that connect interfaces, services, and data to practical problems.</p>
      </header>

      <Suspense fallback={<div className="projects-room__loading" aria-busy="true" />}>
        <ProjectsExhibition />
      </Suspense>

      <aside className="projects-room__context">
        <p>SuperCrawler was part of my internship at 1 Up Park.</p>
        <Link to="/experience">Explore work experience <span aria-hidden="true">→</span></Link>
      </aside>
    </div>
  )
}

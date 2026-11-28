import { lazy, Suspense } from 'react'
import './ExperiencePage.css'
import './ExperienceShowcase.css'

const ExperienceShowcase = lazy(() => import('./ExperienceShowcase'))

export function ExperiencePage() {
  const intro = <>
    <span className="eyebrow">Experience</span>
    <h1 id="experience-title"><span>Software work</span>{' '}<span>in practice.</span></h1>
    <p>My internship experience in Python data engineering, crawling, and AI-oriented prototyping.</p>
  </>

  return (
    <Suspense fallback={
      <div className="experience-showcase">
        <header className="experience-camera__copy experience-camera__fallback page-header--experience">
          {intro}
        </header>
      </div>
    }>
      <ExperienceShowcase intro={intro} />
    </Suspense>
  )
}

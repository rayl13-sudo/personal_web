import { lazy, Suspense } from 'react'
import { Link } from 'react-router'
import { TagList } from '../../components/TagList'
import { superCrawlerTechnologies } from '../../data/portfolio'
import { ProjectDetailLayout } from '../../layouts/ProjectDetailLayout'
import './SuperCrawlerPage.css'

const SuperCrawlerStudy = lazy(() => import('./SuperCrawlerStudy'))

function SuperCrawlerIntro() {
  return (
    <header className="supercrawler-intro">
      <Link className="supercrawler-back" to="/experience">← Work experience</Link>
      <p className="eyebrow">Internship case study / 1 Up Park</p>
      <h1 id="supercrawler-title">SuperCrawler</h1>
      <p className="supercrawler-intro__summary">Python-based data crawling and processing work from my AI Engineer internship at 1 Up Park, July–August 2026.</p>
      <TagList items={superCrawlerTechnologies} />
    </header>
  )
}

export function SuperCrawlerPage() {
  const intro = <SuperCrawlerIntro />

  return (
    <ProjectDetailLayout labelledBy="supercrawler-title" className="supercrawler-study">
      <Suspense fallback={<div className="supercrawler-story">{intro}</div>}>
        <SuperCrawlerStudy intro={intro} />
      </Suspense>
    </ProjectDetailLayout>
  )
}

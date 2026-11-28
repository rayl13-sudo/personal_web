import { useId } from 'react'
import { Link } from 'react-router'
import { PeterParkerArtwork } from '../components/PeterParkerArtwork'
import { TagList } from '../components/TagList'
import { peterParker, superCrawlerTechnologies } from '../data/portfolio'
import { SuperCrawlerFlow } from './projects/SuperCrawlerFlow'
import './ProjectsExhibit.css'

export type ProjectExhibit = {
  id: string
  visual: 'campus-map' | 'research-loop'
  title: string
  subtitle: string
  description: string
  technologies: readonly string[]
  to: string
  actionLabel: string
  repositoryUrl?: string
}

export const projectExhibits: readonly ProjectExhibit[] = [
  {
    ...peterParker,
    id: 'peterparker',
    visual: 'campus-map',
    actionLabel: 'View Details',
  },
  {
    id: 'supercrawler',
    visual: 'research-loop',
    title: 'SuperCrawler',
    subtitle: 'Internship case study / 1 Up Park',
    description: 'Python-based data crawling and processing work from my AI Engineer internship at 1 Up Park, July–August 2026.',
    technologies: superCrawlerTechnologies,
    to: '/projects/supercrawler',
    actionLabel: 'Read the SuperCrawler case study',
  },
]

export function ProjectsExhibit({ exhibit }: {
  exhibit: ProjectExhibit
}) {
  const headingId = useId()

  return (
    <article className={`projects-exhibit projects-exhibit--${exhibit.id} projects-exhibit--${exhibit.visual}`} aria-labelledby={headingId}>
      <div className="projects-exhibit__copy">
        <p className="projects-exhibit__kicker">{exhibit.subtitle}</p>
        <h2 className="projects-exhibit__title" id={headingId}><Link to={exhibit.to}>{exhibit.title}</Link></h2>
        <p className="projects-exhibit__description">{exhibit.description}</p>
        <TagList items={exhibit.technologies} />
        <div className="projects-exhibit__actions">
          <Link className="projects-exhibit__detail-link" to={exhibit.to} aria-label={exhibit.visual === 'campus-map' ? `View ${exhibit.title} details` : undefined}>
            {exhibit.actionLabel} <span aria-hidden="true">↗</span>
          </Link>
          {exhibit.repositoryUrl && <a className="projects-exhibit__repository-link" href={exhibit.repositoryUrl}>GitHub <span aria-hidden="true">↗</span></a>}
        </div>
      </div>
      <div className={`projects-exhibit__art projects-exhibit__art--${exhibit.visual}`}>
        {exhibit.visual === 'campus-map' ? <PeterParkerArtwork /> : <SuperCrawlerFlow />}
      </div>
    </article>
  )
}

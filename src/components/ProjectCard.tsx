import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Card } from './Card'
import { Placeholder } from './Placeholder'
import { TagList } from './TagList'

type ProjectCardProps = {
  headingLevel?: 2 | 3
  artwork?: ReactNode
  project: {
    title: string
    subtitle: string
    description: string
    technologies: readonly string[]
    to: string
    repositoryUrl?: string
  }
}

export function ProjectCard({ project, headingLevel = 2, artwork }: ProjectCardProps) {
  const Heading = headingLevel === 3 ? 'h3' : 'h2'
  return (
    <Card className={`project-card${artwork ? ' project-card--illustrated' : ''}`}>
      {artwork ?? (
        <Placeholder title={`${project.title} screenshot`} media>
          A screenshot from the actual application will appear here.
        </Placeholder>
      )}
      <div className="project-card-body">
        <span className="eyebrow">{project.subtitle}</span>
        <Heading className="project-title"><Link to={project.to}>{project.title}</Link></Heading>
        <p>{project.description}</p>
        <TagList items={project.technologies} />
        <div className="button-row">
          <Link className="button button-primary" to={project.to} aria-label={`View ${project.title} details`}>View Details <span aria-hidden="true">↗</span></Link>
          {project.repositoryUrl && <a className="text-link" href={project.repositoryUrl}>GitHub <span aria-hidden="true">↗</span></a>}
        </div>
      </div>
    </Card>
  )
}

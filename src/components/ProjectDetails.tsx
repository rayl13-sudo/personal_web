import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { PageHeader, type PageHeaderTone } from './PageHeader'
import { TagList } from './TagList'

type ProjectDetailsProps = {
  name: string
  description: string
  category: string
  backTo: string
  backLabel: string
  technologies: readonly string[]
  repositoryUrl?: string
  tone?: PageHeaderTone
  children: ReactNode
}

export function ProjectDetails({
  name,
  description,
  category,
  backTo,
  backLabel,
  technologies,
  repositoryUrl,
  tone = 'plum',
  children,
}: ProjectDetailsProps) {
  return (
    <>
      <PageHeader
        title={name}
        description={description}
        eyebrow={category}
        tone={tone}
        leading={<Link className="back-link" to={backTo}>← {backLabel}</Link>}
      >
        <TagList items={technologies} />
        {repositoryUrl && <a className="button button-secondary" href={repositoryUrl}>GitHub repository <span aria-hidden="true">↗</span></a>}
      </PageHeader>
      {children}
    </>
  )
}

import type { ReactNode } from 'react'
import './ProjectDetailLayout.css'

type ProjectDetailLayoutProps = {
  labelledBy: string
  className?: string
  children: ReactNode
}

/** Case-study content inside SiteLayout. Navigation, route entry, and the avatar stay at the site level. */
export function ProjectDetailLayout({ labelledBy, className, children }: ProjectDetailLayoutProps) {
  const classes = className ? `project-detail-layout ${className}` : 'project-detail-layout'

  return (
    <article className={classes} aria-labelledby={labelledBy}>
      {children}
    </article>
  )
}

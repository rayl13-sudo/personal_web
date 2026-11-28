import { useId } from 'react'
import type { ReactNode } from 'react'

type ContentSectionProps = {
  title: string
  children: ReactNode
  description?: string
}

export function ContentSection({ title, description, children }: ContentSectionProps) {
  const headingId = useId()
  return (
    <section className="content-section" aria-labelledby={headingId}>
      <div className="section-heading">
        <h2 id={headingId}>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      <div className="section-body">{children}</div>
    </section>
  )
}

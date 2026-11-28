import type { ReactNode } from 'react'

type TimelineItem = {
  id: string
  title: string
  organization: string
  dates: ReactNode
  children: ReactNode
}

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li className="timeline-item" key={item.id}>
          <div className="timeline-meta">
            <p className="eyebrow">{item.dates}</p>
            <p className="timeline-organization">{item.organization}</p>
          </div>
          <article className="timeline-content">
            <h2>{item.title}</h2>
            {item.children}
          </article>
        </li>
      ))}
    </ol>
  )
}

import type { ReactNode } from 'react'

type ContentSectionProps = {
  title: string
  children: ReactNode
}

export function ContentSection({ title, children }: ContentSectionProps) {
  return (
    <section className="content-section">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

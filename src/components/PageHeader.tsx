import type { ReactNode } from 'react'

export type PageHeaderTone = 'plum' | 'project' | 'research' | 'experience' | 'about' | 'resume'

type PageHeaderProps = {
  title: string
  description: string
  eyebrow?: string
  tone?: PageHeaderTone
  leading?: ReactNode
  children?: ReactNode
}

export function PageHeader({ title, description, eyebrow, tone = 'plum', leading, children }: PageHeaderProps) {
  return (
    <header className={`page-header page-header--${tone}`}>
      <div className="page-header-inner">
        {leading}
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
      </div>
    </header>
  )
}

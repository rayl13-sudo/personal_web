import type { ReactNode } from 'react'

type PlaceholderProps = {
  title: string
  children: ReactNode
  media?: boolean
}

export function Placeholder({ title, children, media = false }: PlaceholderProps) {
  return (
    <div className={`placeholder${media ? ' media-placeholder' : ''}`}>
      <span className="eyebrow">To be added</span>
      {media ? <p className="placeholder-title">{title}</p> : <h3>{title}</h3>}
      <p>{children}</p>
    </div>
  )
}

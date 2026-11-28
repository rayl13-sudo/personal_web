import { formatResearchPublication, type ResearchWork } from '../data/research'
import './ResearchCollection.css'

type ResearchCollectionProps = {
  papers: readonly ResearchWork[]
  selectedId: string | null
  onSelect: (id: string) => void
}

export function ResearchCollection({ papers, selectedId, onSelect }: ResearchCollectionProps) {
  return (
    <section className="research-collection" id="research-library" aria-labelledby="research-collection-title">
      <h2 id="research-collection-title">Research papers</h2>
      <ul className="research-collection__papers">
        {papers.map(paper => {
          const expanded = paper.id === selectedId
          const titleId = `research-folio-title-${paper.id}`
          const metadataId = `research-folio-meta-${paper.id}`

          return (
            <li key={paper.id} className="research-folio">
              <div className="research-folio__spread">
                <button
                  id={`paper-trigger-${paper.id}`}
                  className="research-folio__cover"
                  type="button"
                  aria-labelledby={titleId}
                  aria-describedby={metadataId}
                  aria-expanded={expanded}
                  aria-controls={expanded ? `research-paper-${paper.id}` : undefined}
                  onClick={() => onSelect(paper.id)}
                >
                  <span className="research-folio__head">
                    {paper.context && <span className="research-folio__context">{paper.context}</span>}
                    <span className="research-folio__mark" aria-hidden="true" />
                  </span>
                  <span id={titleId} className="research-folio__title">{paper.title}</span>
                  <span id={metadataId} className="research-folio__meta">
                    <span>{paper.topic}</span>
                    {paper.publication && <span>{formatResearchPublication(paper.publication)}</span>}
                  </span>
                  <span className="research-folio__action" aria-hidden="true">
                    {expanded ? 'Close study' : 'Read study'} <span>{expanded ? '−' : '+'}</span>
                  </span>
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

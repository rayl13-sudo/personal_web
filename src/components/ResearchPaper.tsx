import { useLayoutEffect, useRef } from 'react'
import { motion, useIsPresent, useReducedMotion } from 'motion/react'
import { formatResearchPublication, type ResearchWork } from '../data/research'
import { ResearchResults } from './ResearchResults'
import { TagList } from './TagList'
import './ResearchPaper.css'

type ResearchPaperProps = {
  paper: ResearchWork
  onClose: () => void
  onReady: (title: HTMLHeadingElement) => void
}

export function ResearchPaper({ paper, onClose, onReady }: ResearchPaperProps) {
  const isPresent = useIsPresent()
  const reduceMotion = useReducedMotion()
  const titleRef = useRef<HTMLHeadingElement>(null)
  const headingId = `research-paper-title-${paper.id}`
  const sectionId = (name: string) => `research-paper-${paper.id}-${name}`
  const hasMethods = paper.methodology?.overview || paper.methodology?.steps?.length || paper.methodology?.note
  const hasMaterials = paper.materialsIntro || paper.materials?.length

  useLayoutEffect(() => {
    if (isPresent && titleRef.current) onReady(titleRef.current)
  }, [isPresent, onReady])

  return (
    <motion.article
      id={`research-paper-${paper.id}`}
      aria-labelledby={headingId}
      className="research-paper"
      inert={!isPresent}
      initial={reduceMotion ? false : { opacity: 0.77 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.29, ease: [0.2, 0.75, 0.3, 1] }}
    >
      <motion.span
        className="research-paper__sheet"
        aria-hidden="true"
        initial={reduceMotion ? false : { scaleX: 0.88 }}
        animate={{ scaleX: 1 }}
        exit={{ scaleX: reduceMotion ? 1 : 0.88 }}
        transition={{ duration: reduceMotion ? 0 : 0.3, ease: [0.2, 0.75, 0.3, 1] }}
      />
      <div className="research-paper__content">
        <button className="research-paper__back" type="button" onClick={onClose}>
          <span aria-hidden="true">←</span> Back to papers
        </button>

        <header className="research-paper__lead">
          <div className="research-paper__masthead">
            <p className="eyebrow">{paper.context ?? paper.topic}</p>
            <h2 ref={titleRef} id={headingId} tabIndex={-1}>{paper.title}</h2>
            {paper.authors?.length ? <p className="research-paper__authors">{paper.authors.join(', ')}</p> : null}
            {paper.publication && <p className="research-paper__publication">{formatResearchPublication(paper.publication)}</p>}
            {paper.description && <p className="research-paper__standfirst">{paper.description}</p>}
            {paper.links?.length ? (
              <ul className="research-paper__links" aria-label="Paper and supporting links">
                {paper.links.map(link => <li key={link.href}><a href={link.href}>{link.label} <span aria-hidden="true">↗</span></a></li>)}
              </ul>
            ) : null}
          </div>
          {paper.abstract && (
            <section className="research-reading research-abstract" aria-labelledby={sectionId('abstract')}>
              <h3 id={sectionId('abstract')}>Abstract</h3>
              <p>{paper.abstract}</p>
              {paper.topics?.length ? <TagList label="Research topics" items={paper.topics} /> : null}
            </section>
          )}
        </header>

        {paper.motivation && (
          <section className="research-reading research-section" aria-labelledby={sectionId('question')}>
            <h3 id={sectionId('question')}>Problem statement</h3>
            <p>{paper.motivation}</p>
          </section>
        )}

        {hasMethods && (
          <section className="research-reading research-section" aria-labelledby={sectionId('methodology')}>
            <h3 id={sectionId('methodology')}>Methodology</h3>
            {paper.methodology?.overview && <p>{paper.methodology.overview}</p>}
            {paper.methodology?.steps?.length ? (
              <div className="research-methods">
                {paper.methodology.steps.map((step) => (
                  <div key={step.title}>
                    {step.label && <p className="eyebrow">{step.label}</p>}
                    <h4>{step.title}</h4>
                    <p>{step.description}</p>
                  </div>
                ))}
              </div>
            ) : null}
            {paper.methodology?.note && (
              <aside className="research-note" aria-labelledby={sectionId('protocol')}>
                <h4 id={sectionId('protocol')}>{paper.methodology.note.title}</h4>
                <p>{paper.methodology.note.description}</p>
              </aside>
            )}
          </section>
        )}

        {paper.findings && (
          <section className="research-section research-findings" aria-labelledby={sectionId('findings')}>
            <div className="research-reading"><h3 id={sectionId('findings')}>Key findings</h3></div>
            <ResearchResults findings={paper.findings} />
          </section>
        )}

        {paper.technologies?.length || paper.toolsNote ? (
          <section className="research-reading research-section" aria-labelledby={sectionId('tools')}>
            <h3 id={sectionId('tools')}>Research tools &amp; technologies</h3>
            {paper.technologies?.length ? <TagList items={paper.technologies} /> : null}
            {paper.toolsNote && <p className="caption">{paper.toolsNote}</p>}
          </section>
        ) : null}

        {hasMaterials && (
          <section className="research-reading research-section" aria-labelledby={sectionId('materials')}>
            <h3 id={sectionId('materials')}>Research materials</h3>
            {paper.materialsIntro && <p>{paper.materialsIntro}</p>}
            {paper.materials?.length ? (
              <div className="research-materials">
                {paper.materials.map((material) => (
                  <div key={material.title}><h4>{material.title}</h4><p>{material.description}</p></div>
                ))}
              </div>
            ) : null}
          </section>
        )}

        <div className="research-paper__end">
          <button className="research-paper__back" type="button" onClick={onClose}>
            <span aria-hidden="true">←</span> Back to papers
          </button>
        </div>
      </div>
    </motion.article>
  )
}

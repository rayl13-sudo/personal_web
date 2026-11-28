import { useId } from 'react'
import { motion } from 'motion/react'
import { ProjectsExhibit, projectExhibits } from './ProjectsExhibit'
import { useProjectsExhibition } from './useProjectsExhibition'

export default function ProjectsExhibition() {
  const galleryId = useId()
  const hintId = useId()
  const count = projectExhibits.length
  const { viewportRef, trackRef, progress, onKeyDown, previous, next, currentIndex, canPrevious, canNext } =
    useProjectsExhibition(count)

  return (
    <div className="projects-exhibition" role="region" aria-label="Software project gallery">
      <div className="projects-exhibition__stage">
        <div className="projects-exhibition__light" aria-hidden="true" />
        {count > 1 && (
          <div className="projects-exhibition__navigation">
            <p className="projects-exhibition__hint" id={hintId}>Scroll sideways or use the arrows to explore.</p>
            <div className="projects-exhibition__progress" aria-hidden="true">
              <motion.span style={{ scaleX: progress }} />
            </div>
            <div className="projects-exhibition__controls">
              <span className="projects-exhibition__count" aria-live="polite" aria-atomic="true">
                <span className="visually-hidden">Project </span>{String(currentIndex + 1).padStart(2, '0')}
                <span aria-hidden="true"> / </span><span className="visually-hidden"> of </span>{String(count).padStart(2, '0')}
              </span>
              <button type="button" aria-label="Previous project" aria-controls={galleryId} aria-disabled={!canPrevious} onClick={canPrevious ? previous : undefined}>
                <span aria-hidden="true">←</span>
              </button>
              <button type="button" aria-label="Next project" aria-controls={galleryId} aria-disabled={!canNext} onClick={canNext ? next : undefined}>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        )}
        <div
          ref={viewportRef}
          id={galleryId}
          className="projects-exhibition__viewport"
          tabIndex={0}
          role="group"
          aria-label="Scrollable project exhibition"
          aria-describedby={count > 1 ? hintId : undefined}
          aria-keyshortcuts="ArrowLeft ArrowRight Home End"
          onKeyDown={onKeyDown}
        >
          <div ref={trackRef} className="projects-exhibition__track">
            {projectExhibits.map(exhibit => <ProjectsExhibit key={exhibit.id} exhibit={exhibit} />)}
          </div>
        </div>
      </div>
    </div>
  )
}

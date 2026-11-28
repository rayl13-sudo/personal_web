import { useCallback, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { ResearchCollection } from '../components/ResearchCollection'
import { ResearchPaper } from '../components/ResearchPaper'
import { researchWorks } from '../data/research'
import './ResearchPage.css'

function ResearchIntro() {
  return (
    <header className="page-header page-header--research" aria-labelledby="research-intro-title">
      <div className="page-header-inner research-intro">
        <div className="research-intro__copy">
          <p className="eyebrow">AI Research</p>
          <h1 id="research-intro-title"><span>Research</span>{' '}<em>Library</em></h1>
          <p className="research-intro__summary">Explore my research on LLM safety monitoring, audit-budget calibration, and multi-agent debate.</p>
        </div>
        <div className="research-orbit" aria-hidden="true">
          <div className="research-orbit__plot">
            <i className="research-orbit__ring" />
            <i className="research-orbit__ring research-orbit__ring--inner" />
            <i className="research-orbit__ring research-orbit__ring--core" />
            <i className="research-orbit__path research-orbit__path--first" />
            <i className="research-orbit__path research-orbit__path--second" />
            <i className="research-orbit__center" />
            <i className="research-orbit__node research-orbit__node--first" />
            <i className="research-orbit__node research-orbit__node--second" />
            <i className="research-orbit__node research-orbit__node--third" />
          </div>
        </div>
        <div className="research-intro__bottom">
          <a className="research-intro__read" href="#research-library">
            <span aria-hidden="true">↓</span> Browse papers
          </a>
        </div>
      </div>
    </header>
  )
}

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
}

export function ResearchPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selectedPaper = researchWorks.find(paper => paper.id === selectedId)

  const revealPaper = useCallback((title: HTMLHeadingElement) => {
    title.focus({ preventScroll: true })
    title.closest('article')?.scrollIntoView({ block: 'start', behavior: scrollBehavior() })
  }, [])

  const closePaper = () => {
    const trigger = document.getElementById(`paper-trigger-${selectedId}`)
    setSelectedId(null)
    trigger?.focus({ preventScroll: true })
    trigger?.scrollIntoView({ block: 'center', behavior: scrollBehavior() })
  }

  const selectPaper = (id: string) => {
    if (id === selectedId) {
      closePaper()
    } else {
      setSelectedId(id)
    }
  }

  return (
    <>
      <ResearchIntro />
      <ResearchCollection papers={researchWorks} selectedId={selectedPaper?.id ?? null} onSelect={selectPaper} />
      <AnimatePresence initial={false} mode="wait">
        {selectedPaper && (
          <ResearchPaper key={selectedPaper.id} paper={selectedPaper} onClose={closePaper} onReady={revealPaper} />
        )}
      </AnimatePresence>
    </>
  )
}

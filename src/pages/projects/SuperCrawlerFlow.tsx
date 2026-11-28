import { useId } from 'react'
import './SuperCrawlerFlow.css'

const inputPaths = [
  'M240 84V111H110V137',
  'M240 111H194V137',
  'M240 111H286V137',
  'M240 111H370V137',
]
const lanePaths = ['M110 201V232', 'M194 201V232', 'M286 201V232', 'M370 201V232']
const evidencePaths = [
  'M110 253V275Q110 285 120 285H240V330',
  'M194 253V285',
  'M286 253V285H240',
  'M370 253V275Q370 285 360 285H240',
]
const feedbackPath = 'M130 366H40Q32 366 32 358V60Q32 52 40 52H135'

export function SuperCrawlerFlow() {
  const id = useId().replaceAll(':', '')

  return (
    <figure className="supercrawler-flow" aria-labelledby={`${id}-title`} aria-describedby={`${id}-description ${id}-caption`}>
      <figcaption className="supercrawler-flow__heading" id={`${id}-title`}>
        <span>Research loop</span>
        <span className="supercrawler-flow__heading-note">Conceptual workflow</span>
      </figcaption>
      <p className="supercrawler-flow__sr-only" id={`${id}-description`}>Search plans guide concurrent research workers. A coordinator synthesizes evidence and refines later search plans. Parallel lanes illustrate concurrency without specifying a worker count.</p>
      <div className="supercrawler-flow__stage" aria-hidden="true">
        <svg className="supercrawler-flow__drawing" viewBox="0 0 480 420" fill="none">
          <defs>
            <marker id={`${id}-arrow`} viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M1 1L6 4L1 7" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
            </marker>
          </defs>
          <rect className="supercrawler-flow__frame" x="135" y="20" width="210" height="64" rx="2" />
          <rect className="supercrawler-flow__frame" x="60" y="137" width="360" height="116" rx="2" />
          <rect className="supercrawler-flow__frame" x="130" y="330" width="220" height="72" rx="2" />
          <g className="supercrawler-flow__wires-base">
            {[...inputPaths, ...lanePaths, ...evidencePaths, feedbackPath].map((path) => <path d={path} key={path} />)}
          </g>
          <g className="supercrawler-flow__wires-active">
            {inputPaths.map((path) => <path d={path} key={path} />)}
            {lanePaths.map((path) => <path d={path} key={path} />)}
            {evidencePaths.map((path) => <path d={path} key={path} />)}
            <path className="supercrawler-flow__feedback-wire" d={feedbackPath} />
          </g>
          <g className="supercrawler-flow__arrows" markerEnd={`url(#${id}-arrow)`}>
            <path d="M240 316V329" />
            <path d="M121 52H134" />
          </g>
          <rect className="supercrawler-flow__node-light" x="135" y="20" width="210" height="64" rx="2" />
          <rect className="supercrawler-flow__node-light supercrawler-flow__node-light--workers" x="60" y="137" width="360" height="116" rx="2" />
          <rect className="supercrawler-flow__node-light supercrawler-flow__node-light--coordinator" x="130" y="330" width="220" height="72" rx="2" />
          <path className="supercrawler-flow__worker-divider" d="M78 188H402" />
          <g className="supercrawler-flow__lane-marks">
            {[110, 194, 286, 370].map((x) => <g key={x}><path d={`M${x - 10} 211H${x + 10}M${x - 10} 218H${x + 10}`} /><circle cx={x} cy="238" r="2" /></g>)}
          </g>
          <path className="supercrawler-flow__convergence-mark" d="M231 304L240 313L249 304" />
        </svg>
        <div className="supercrawler-flow__node-label supercrawler-flow__node-label--plans">Search plans</div>
        <div className="supercrawler-flow__node-label supercrawler-flow__node-label--workers"><span>Research workers</span><small>Concurrent research</small></div>
        <div className="supercrawler-flow__node-label supercrawler-flow__node-label--coordinator"><span>Coordinator</span><small>Evidence synthesis</small></div>
        <span className="supercrawler-flow__feedback-label">Refined<br />search plans</span>
      </div>
      <div className="supercrawler-flow__support">
        <div className="supercrawler-flow__support-row">
          <span className="supercrawler-flow__support-light" aria-hidden="true" />
          <strong>Failure handling</strong>
          <p>Deterministic query fallbacks + isolated error handling.</p>
        </div>
        <div className="supercrawler-flow__support-row supercrawler-flow__support-row--dedup">
          <span className="supercrawler-flow__support-light" aria-hidden="true" />
          <strong>Chinese–English deduplication</strong>
          <p>Embeddings + similarity; ambiguous matches → LLM review.</p>
        </div>
      </div>
      <p className="supercrawler-flow__caption" id={`${id}-caption`}>Conceptual workflow; parallel lanes are illustrative.</p>
    </figure>
  )
}

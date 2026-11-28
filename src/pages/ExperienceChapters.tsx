import { useId } from 'react'
import { Link } from 'react-router'
import { superCrawlerTechnologies } from '../data/portfolio'
import './ExperienceChapters.css'

const crawlerContributions = [
  'Extended SuperCrawler, a Python/SQLite product requirement discovery system, with concurrent research workers and a coordinator that synthesized evidence and refined subsequent search plans.',
  'Kept research cycles running during model API and worker failures through deterministic query fallbacks and isolated error handling.',
  'Implemented Chinese–English requirement deduplication using multilingual sentence embeddings, similarity scores, and LLM review of ambiguous matches.',
]

const matchingContribution = 'Developed a separate account-matching prototype using YouTube Data API lookup and search, public profile evidence, and explainable match decisions.'

type DiagramVariant = 'crawler' | 'matching'

function DiagramGeometry({ variant }: { variant: DiagramVariant }) {
  return (
    <>
      <span className="experience-chapters__connector experience-chapters__connector--first" />
      <span className="experience-chapters__connector experience-chapters__connector--second" />
      <div className="experience-chapters__geometry-nodes">
        {[0, 1, 2].map((index) => (
          <span className={`experience-chapters__geometry-node experience-chapters__geometry-node--${index}`} key={index}>
            {variant === 'crawler' ? <span className="experience-chapters__parallel-lines" /> : (
              <span className={`experience-chapters__symbol experience-chapters__symbol--${index}`}>
                {index === 0 ? <span>{'{ }'}</span> : <><i /><i /><i /></>}
              </span>
            )}
          </span>
        ))}
      </div>
      {variant === 'crawler' && <span className="experience-chapters__feedback-path" />}
    </>
  )
}

function WorkChapter({ variant }: { variant: DiagramVariant }) {
  const titleId = useId()
  const crawler = variant === 'crawler'

  return (
    <article className={`experience-chapters__chapter experience-chapters__chapter--${variant}`} aria-labelledby={titleId}>
      <header className="experience-chapters__chapter-heading">
        <h4 id={titleId}>{crawler ? 'SuperCrawler' : 'Account-matching prototype'}</h4>
      </header>
      <figure className={`experience-chapters__diagram experience-chapters__diagram--${variant}`}>
        <div className="experience-chapters__diagram-stage" aria-hidden="true">
          <div className="experience-chapters__geometry experience-chapters__geometry--lit">
            <DiagramGeometry variant={variant} />
          </div>
          <div className="experience-chapters__diagram-terms">
            {crawler ? <>
              <span>Search<br />plans</span>
              <span>Concurrent<br />research workers</span>
              <span>Coordinator</span>
            </> : <>
              <span>YouTube Data API<br /><small>Lookup + search</small></span>
              <span>Public profile<br />evidence</span>
              <span>Explainable<br />match decisions</span>
            </>}
          </div>
          {crawler && <span className="experience-chapters__feedback-label">Refined search plans</span>}
        </div>
        <figcaption>{crawler ? 'SuperCrawler research loop' : 'Account-matching prototype workflow'}</figcaption>
      </figure>
      <ul className="experience-chapters__contributions">
        {(crawler ? crawlerContributions : [matchingContribution]).map((contribution) => <li key={contribution}>{contribution}</li>)}
      </ul>
      {crawler && <>
        <ul className="experience-chapters__technologies" aria-label="Technologies">
          {superCrawlerTechnologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <Link className="experience-chapters__case-link" to="/projects/supercrawler">Read the SuperCrawler case study <span aria-hidden="true">↗</span></Link>
      </>}
    </article>
  )
}

export function ExperienceChapters() {
  const headingId = useId()
  const contributionsId = useId()
  const materialsId = useId()

  return (
    <section className="experience-chapters" aria-labelledby={headingId}>
      <div className="experience-chapters__layout">
        <aside className="experience-chapters__index">
          <h2 id={headingId}>Work Experience</h2>
          <p className="experience-chapters__company">1 Up Park</p>
          <p className="experience-chapters__role">AI Engineer Intern</p>
          <p className="experience-chapters__dates"><time dateTime="2026-07">July</time>–<time dateTime="2026-08">August 2026</time></p>
          <span className="experience-chapters__index-rule" aria-hidden="true" />
        </aside>
        <div className="experience-chapters__reading">
          <header className="experience-chapters__overview">
            <p>Worked on Python data pipelines, crawling, concurrent processing, and account-matching prototypes at 1 Up Park.</p>
            <h3 id={contributionsId}>Areas of contribution</h3>
          </header>
          <div role="group" aria-labelledby={contributionsId}>
            <WorkChapter variant="crawler" />
            <WorkChapter variant="matching" />
          </div>
        </div>
      </div>
      <div className="experience-chapters__layout">
        <aside className="experience-chapters__supporting" aria-labelledby={materialsId}>
          <h3 id={materialsId}>Supporting materials</h3>
          <p>Approved diagrams, screenshots, and any additional measured outcomes can be added when available.</p>
        </aside>
      </div>
    </section>
  )
}

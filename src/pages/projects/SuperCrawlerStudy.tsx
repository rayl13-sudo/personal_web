import type { ReactNode } from 'react'
import { SuperCrawlerFlow } from './SuperCrawlerFlow'

const architecture = [
  { area: 'Research', title: 'Concurrent workers', description: 'Collect and research requirements with isolated error handling.' },
  { area: 'Coordination', title: 'Evidence synthesis', description: 'A coordinator combines evidence and feeds back into later search plans.' },
  { area: 'Data quality', title: 'Deduplication', description: 'Embeddings, similarity scores, and LLM review help identify overlapping requirements.' },
]

const implementation = [
  'Extended the Python/SQLite discovery system rather than starting a separate personal project.',
  'Built research workers and a coordinator with feedback-driven search planning.',
  'Added deterministic query fallbacks and isolated error handling to continue research during failures.',
  'Implemented multilingual requirement deduplication with review for ambiguous cases.',
]

export default function SuperCrawlerStudy({ intro }: { intro: ReactNode }) {

  return (
    <>
      <div className="supercrawler-story">
        {intro}
        <div className="supercrawler-visual">
          <SuperCrawlerFlow />
        </div>
        <div className="supercrawler-context">
          <section className="supercrawler-copy" aria-labelledby="supercrawler-context">
            <h2 id="supercrawler-context">Internship context</h2>
            <p>During my AI Engineer internship, I extended SuperCrawler, an existing Python/SQLite product requirement discovery system. My work covered concurrent research, evidence synthesis, failure handling, and multilingual deduplication. I also developed a separate explainable account-matching prototype.</p>
          </section>
          <section className="supercrawler-copy" aria-labelledby="supercrawler-problem">
            <h2 id="supercrawler-problem">The problem</h2>
            <p>Collecting product requirements involves searching across sources, synthesizing evidence, and recognizing duplicate requirements. The system also needed to continue its research cycles when model APIs or individual workers failed.</p>
          </section>
        </div>

        <section className="supercrawler-architecture supercrawler-copy" aria-labelledby="supercrawler-architecture">
          <h2 id="supercrawler-architecture">Architecture overview</h2>
          <p>The main components described in my internship work.</p>
          <ol className="supercrawler-components">
            {architecture.map(({ area, title, description }) => (
              <li key={area}>
                <span className="eyebrow">{area}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
          <p className="supercrawler-note">Python and SQLite support the system. Detailed data flow and deployment diagrams are still to be added.</p>
        </section>
      </div>

      <div className="supercrawler-report">
        <div className="supercrawler-report__technical">
          <section className="supercrawler-copy" aria-labelledby="supercrawler-work">
            <h2 id="supercrawler-work">Core work areas</h2>
            <div className="supercrawler-work">
              <div>
                <h3>Concurrent research</h3>
                <p>Research workers and a coordinator synthesized evidence, with a feedback loop that refined later search plans.</p>
              </div>
              <div>
                <h3>Multilingual deduplication</h3>
                <p>Chinese–English requirements were compared using sentence embeddings, title and context similarity, and LLM review of ambiguous matches.</p>
              </div>
            </div>
          </section>

          <section className="supercrawler-stack supercrawler-copy" aria-labelledby="supercrawler-stack">
            <h2 id="supercrawler-stack">Technology stack</h2>
            <dl>
              <div><dt>Language</dt><dd>Python</dd></div>
              <div><dt>Storage</dt><dd>SQLite</dd></div>
              <div><dt>Processing</dt><dd>Concurrent workers, data processing, deduplication</dd></div>
              <div><dt>Language &amp; matching</dt><dd>Multilingual sentence embeddings, LLM review</dd></div>
            </dl>
          </section>
        </div>

        <section className="supercrawler-highlights supercrawler-copy" aria-labelledby="supercrawler-implementation">
          <h2 id="supercrawler-implementation">Implementation highlights</h2>
          <div className="supercrawler-highlights__trace">
            <span aria-hidden="true" />
            <ul>
              {implementation.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </section>

        <section className="supercrawler-matching supercrawler-copy" aria-labelledby="supercrawler-matching">
          <h2 id="supercrawler-matching">Related internship work: account matching</h2>
          <div>
            <p>I developed a separate prototype for explainable cross-platform account matching. It integrated YouTube Data API lookup and search, ranked candidates using public profile evidence, and returned explainable match decisions.</p>
            <p className="supercrawler-note">This was related internship work, distinct from the SuperCrawler requirement discovery system.</p>
          </div>
        </section>

        <section className="supercrawler-materials supercrawler-copy" aria-labelledby="supercrawler-materials">
          <h2 id="supercrawler-materials">Screenshots &amp; supporting materials</h2>
          <div className="supercrawler-materials__notes">
            <div><h3>Pipeline walkthrough</h3><p>Approved screenshots or a technical walkthrough have not been provided.</p></div>
            <div><h3>Repository or demo</h3><p>No public repository or demo URL has been provided.</p></div>
          </div>
        </section>
      </div>
    </>
  )
}

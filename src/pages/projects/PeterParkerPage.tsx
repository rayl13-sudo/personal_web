import { ProjectDetails } from '../../components/ProjectDetails'
import { ContentSection } from '../../components/ContentSection'
import { Card } from '../../components/Card'
import { Placeholder } from '../../components/Placeholder'
import { PeterParkerArtwork } from '../../components/PeterParkerArtwork'
import { contact, peterParker } from '../../data/portfolio'

export function PeterParkerPage() {
  return (
    <ProjectDetails
      name="PeterParker"
      category="Project case study / UCI Parking Finder"
      description={peterParker.description}
      backTo="/projects"
      backLabel="All projects"
      technologies={peterParker.technologies}
      repositoryUrl={peterParker.repositoryUrl}
      tone="project"
    >
      <div className="case-study-artwork">
        <PeterParkerArtwork wide />
      </div>
      <ContentSection title="The problem">
        <p>Finding parking near a campus destination involves both location and parking rules. PeterParker brings that information into a map-based interface centered on UC Irvine.</p>
      </ContentSection>
      <ContentSection title="Key features">
        <div className="content-grid three-columns">
          <Card><h3>Map-based discovery</h3><p>Browse parking locations through an interactive Leaflet map.</p></Card>
          <Card><h3>Permit-aware parking</h3><p>Check parking eligibility against permit zones, campus time, and weekday or weekend restrictions.</p></Card>
          <Card><h3>Campus trip planning</h3><p>Plan driving and walking routes with editable trip endpoints and turn-by-turn directions.</p></Card>
        </div>
        <p className="caption">The application also includes Supabase authentication, PostgreSQL-backed profiles, and community reviews. See the <a href={`${peterParker.repositoryUrl}#readme`}>project README</a>.</p>
      </ContentSection>
      <ContentSection title="Technology stack">
        <dl className="stack-list">
          <div><dt>Interface & mapping</dt><dd>JavaScript, Leaflet</dd></div>
          <div><dt>Backend & APIs</dt><dd>FastAPI, REST APIs</dd></div>
          <div><dt>Data & platform</dt><dd>PostgreSQL, Supabase</dd></div>
        </dl>
      </ContentSection>
      <ContentSection title="Architecture overview" description="A high-level view of the application’s technology stack.">
        <ol className="architecture-flow">
          <li><span className="eyebrow">01 / Interface</span><h3>Browser & map</h3><p>JavaScript + Leaflet</p></li>
          <li><span className="eyebrow">02 / Service</span><h3>Application API</h3><p>FastAPI + REST APIs</p></li>
          <li><span className="eyebrow">03 / Data</span><h3>Persistence</h3><p>PostgreSQL + Supabase</p></li>
        </ol>
      </ContentSection>
      <ContentSection title="Implementation highlights">
        <ul className="detail-list">
          <li>Built the full-stack application using JavaScript, Leaflet, FastAPI, and PostgreSQL.</li>
          <li>Developed a Python pipeline combining 258 OpenStreetMap parking records and 561 destinations with official UCI capacity, accessibility, and EV charging data.</li>
          <li>Implemented a time-aware rules engine for 20 permit types, using assigned zones, campus time, and weekday/weekend restrictions.</li>
          <li>Integrated OSRM driving and walking routes, browser geolocation, editable endpoints, turn-by-turn directions, and route caching.</li>
          <li>Added Supabase authentication and PostgreSQL-backed profiles and reviews; automated testing and Vercel deployments through GitHub Actions.</li>
        </ul>
        <p className="caption">Implementation details and dataset counts are summarized from my <a href={contact.resumeUrl}>resume</a>. Data counts describe the documented project snapshot.</p>
      </ContentSection>
      <ContentSection title="Screenshots & demo">
        <div className="content-grid">
          <Placeholder title="Application screenshots" media>Real screenshots of the map and parking experience have not been supplied yet.</Placeholder>
          <Placeholder title="Demo walkthrough" media>A confirmed demo link or recording can be added here.</Placeholder>
        </div>
      </ContentSection>
      <ContentSection title="Explore the code"><p>The source code and project documentation are available on GitHub.</p><a className="button button-secondary" href={peterParker.repositoryUrl}>View PeterParker on GitHub <span aria-hidden="true">↗</span></a></ContentSection>
    </ProjectDetails>
  )
}

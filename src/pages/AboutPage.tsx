import { ContentSection } from '../components/ContentSection'
import { PageHeader } from '../components/PageHeader'

export function AboutPage() {
  return (
    <>
      <PageHeader title="About Me" description="My background, interests, and technical skills." />
      <ContentSection title="Background">
        <p>A short biography and details about my studies at UC Irvine will go here.</p>
      </ContentSection>
      <ContentSection title="Technical Skills">
        <div className="content-grid">
          <div>
            <h3>Languages</h3>
            <p>Programming languages will be listed here.</p>
          </div>
          <div>
            <h3>Frameworks & tools</h3>
            <p>Frameworks, libraries, and development tools will be listed here.</p>
          </div>
        </div>
      </ContentSection>
    </>
  )
}

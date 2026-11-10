import { Link } from 'react-router'
import { ContentSection } from '../components/ContentSection'
import { PageHeader } from '../components/PageHeader'

export function HomePage() {
  return (
    <>
      <PageHeader
        title="Hi, I'm Your Name."
        description="I'm a Computer Science student at UC Irvine, seeking Software Engineering and AI internships."
      />
      <ContentSection title="Welcome">
        <p>A short introduction to my background, interests, and goals will go here.</p>
      </ContentSection>
      <div className="page-links">
        <Link to="/projects">Explore projects →</Link>
        <Link to="/about">About me →</Link>
      </div>
    </>
  )
}

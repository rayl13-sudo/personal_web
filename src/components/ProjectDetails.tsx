import { Link } from 'react-router'
import { ContentSection } from './ContentSection'
import { PageHeader } from './PageHeader'

type ProjectDetailsProps = {
  name: string
}

export function ProjectDetails({ name }: ProjectDetailsProps) {
  return (
    <>
      <Link className="back-link" to="/projects">← All projects</Link>
      <PageHeader title={name} description={`Project details for ${name}.`} />
      <ContentSection title="Overview">
        <p>A description of the problem, project goals, and solution will go here.</p>
      </ContentSection>
      <ContentSection title="My contributions">
        <p>Implementation details, responsibilities, and outcomes will go here.</p>
      </ContentSection>
      <ContentSection title="Technologies">
        <p>The languages, frameworks, and tools used will be listed here.</p>
      </ContentSection>
    </>
  )
}

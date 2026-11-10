import { ContentSection } from '../components/ContentSection'
import { PageHeader } from '../components/PageHeader'

export function ResumePage() {
  return (
    <>
      <PageHeader title="Resume" description="Education, experience, and qualifications." />
      <ContentSection title="Resume document">
        <p>A resume preview and download link will go here when the document is ready.</p>
      </ContentSection>
    </>
  )
}

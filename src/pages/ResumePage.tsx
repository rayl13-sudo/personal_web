import { ContentSection } from '../components/ContentSection'
import { PageHeader } from '../components/PageHeader'
import { ContactLinks } from '../components/ContactLinks'
import { HoldButton } from '../components/HoldButton'
import { contact } from '../data/portfolio'

const resumeFilename = 'Ray-Li-Resume.pdf'

function downloadResume() {
  const link = document.createElement('a')
  link.href = contact.resumeUrl
  link.download = resumeFilename
  document.body.append(link)
  link.click()
  link.remove()
}

export function ResumePage() {
  return (
    <>
      <PageHeader tone="resume" eyebrow="Background & qualifications" title="Resume" description="My education, technical skills, and experience in one place.">
        <HoldButton holdTime={1000} onHold={downloadResume}>Hold to download resume</HoldButton>
      </PageHeader>
      <ContentSection title="Resume preview" description="A preview of the supplied PDF. Open the PDF for full-size reading and selectable text.">
        <div className="resume-toolbar">
          <span>Ray Li · Resume.pdf</span>
          <div className="resume-toolbar__actions">
            <a className="text-link" href={contact.resumeUrl}>Open PDF <span aria-hidden="true">↗</span></a>
            <a className="text-link" href={contact.resumeUrl} download={resumeFilename}>Download PDF <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <a className="resume-preview" href={contact.resumeUrl} aria-label="Open Ray Li’s resume PDF">
          <img src={contact.resumePreviewUrl} alt="Preview of Ray Li’s resume. Open the PDF for the full document and selectable text." width="1391" height="1800" />
        </a>
      </ContentSection>
      <ContentSection title="Get in touch" description="For Software Engineering and AI internship opportunities.">
        <a className="contact-email" href={`mailto:${contact.email}`}>{contact.email}</a>
        <ContactLinks />
      </ContentSection>
    </>
  )
}

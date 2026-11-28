import { contact } from '../data/portfolio'

export function ContactLinks() {
  return (
    <ul className="contact-links" aria-label="Contact links">
      <li><a href={`mailto:${contact.email}`}>Email <span aria-hidden="true">↗</span></a></li>
      <li><a href={contact.linkedInUrl}>LinkedIn <span aria-hidden="true">↗</span></a></li>
      <li><a href={contact.githubUrl}>GitHub <span aria-hidden="true">↗</span></a></li>
    </ul>
  )
}

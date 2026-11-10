import { Link } from 'react-router'
import { PageHeader } from '../components/PageHeader'

export function ProjectsPage() {
  return (
    <>
      <PageHeader title="Software Projects" description="A selection of software projects and implementation details." />
      <ul className="project-list">
        <li>
          <h2><Link to="/projects/peterparker">PeterParker →</Link></h2>
          <p>A short project summary will go here.</p>
        </li>
        <li>
          <h2><Link to="/projects/supercrawler">SuperCrawler →</Link></h2>
          <p>A short project summary will go here.</p>
        </li>
      </ul>
    </>
  )
}

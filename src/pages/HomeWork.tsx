import { Link } from 'react-router'
import './HomeWork.css'

const destinations = [
  {
    to: '/projects',
    title: 'Projects',
    description: 'Full-stack development, from the map interface to the API and database.',
    accent: 'projects',
  },
  {
    to: '/research',
    title: 'Research',
    description: 'LLM monitoring and audit-budget calibration for code-backdoor tasks.',
    accent: 'research',
  },
  {
    to: '/experience',
    title: 'Experience',
    description: 'Python pipelines, concurrent crawling, and account-matching prototypes at 1 Up Park.',
    accent: 'experience',
  },
]

export function HomeWork() {
  return (
    <section className="home-work" aria-labelledby="home-work-title">
      <div className="home-work__heading">
        <h2 id="home-work-title">Explore<br />{' '}my work<span>.</span></h2>
        <div className="home-work__rosette" aria-hidden="true">
          <span />
          <span />
        </div>
      </div>
      <ul className="home-work__list">
        {destinations.map((item) => (
          <li className={`home-work__item home-work__item--${item.accent}`} key={item.to}>
            <Link className="home-work__link" to={item.to}>
              <span className="home-work__entry">
                <span className="home-work__name">{item.title}</span>
                <span className="home-work__description">{item.description}</span>
              </span>
              <span className="home-work__arrow" aria-hidden="true">↗</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

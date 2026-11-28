import { useId } from 'react'
import { skillGroups } from '../data/portfolio'
import './AboutSkills.css'

const skillMarks: Record<string, string> = {
  Python: 'Py',
  'C++': '++',
  JavaScript: 'JS',
  SQL: 'SQL',
  'HTML/CSS': '</>',
  FastAPI: '↯',
  'REST APIs': '↔',
  PostgreSQL: 'Pg',
  SQLite: 'Sq',
  Supabase: '↗',
  GitHub: '{ }',
}

const skillNames: Record<string, string> = {
  Python: 'python', 'C++': 'cpp', JavaScript: 'javascript', SQL: 'sql', 'HTML/CSS': 'html-css',
  FastAPI: 'fastapi', 'REST APIs': 'rest-apis', PostgreSQL: 'postgresql', SQLite: 'sqlite',
  Supabase: 'supabase', Git: 'git', GitHub: 'github', Leaflet: 'leaflet',
}

const settledAngles = [-3, 3, -1, -6, 2]
const groupNames = ['languages', 'backend', 'databases', 'tools']

function SkillMark({ name }: { name: string }) {
  if (name === 'Git') {
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M10 8v16M10 18c0-5 12-2 12-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="10" cy="7" r="3" fill="currentColor" /><circle cx="10" cy="25" r="3" fill="currentColor" /><circle cx="22" cy="7" r="3" fill="currentColor" />
      </svg>
    )
  }
  if (name === 'Leaflet') {
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M7 25c-1-12 7-18 19-18 0 12-6 20-17 17M7 27 23 11M12 21l-1-6M17 17l6 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  return <span aria-hidden="true">{skillMarks[name] ?? name.slice(0, 2)}</span>
}

function SkillPiece({ name, groupIndex, index }: {
  name: string
  groupIndex: number
  index: number
}) {
  const restingAngle = settledAngles[(index + groupIndex * 2) % settledAngles.length]

  return (
    <li
      className={`about-skills__item about-skills__item--${skillNames[name] ?? 'other'}`}
      style={{ rotate: `${restingAngle}deg` }}
    >
      <span className="about-skills__piece">
        <span className="about-skills__mark"><SkillMark name={name} /></span>
        <span className="about-skills__name">{name}</span>
      </span>
    </li>
  )
}

function SkillGroup({ group, index, headingId }: {
  group: (typeof skillGroups)[number]
  index: number
  headingId: string
}) {
  return (
    <section className={`about-skills__group about-skills__group--${groupNames[index] ?? 'other'}`} aria-labelledby={`${headingId}-${index}`}>
      <h3 id={`${headingId}-${index}`}>
        {group.title}
      </h3>
      <ul className="about-skills__list" aria-label={group.title}>
        {group.skills.map((skill, skillIndex) => (
          <SkillPiece name={skill} groupIndex={index} index={skillIndex} key={skill} />
        ))}
      </ul>
    </section>
  )
}

export function AboutSkills() {
  const headingId = useId()

  return (
    <section className="about-skills" aria-labelledby={headingId}>
      <header className="about-skills__header">
        <h2 id={headingId}>Technical <span>Skills</span></h2>
        <p>The languages and tools I use across software and data work.</p>
        <span className="about-skills__asterisk" aria-hidden="true" />
      </header>
      <div className="about-skills__composition">
        {skillGroups.map((group, index) => (
          <SkillGroup group={group} index={index} headingId={headingId} key={group.title} />
        ))}
      </div>
    </section>
  )
}

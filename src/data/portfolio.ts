const publicBase = import.meta.env.BASE_URL

export const contact = {
  email: 'lraykun@gmail.com',
  linkedInUrl: 'https://www.linkedin.com/in/ruikunli11',
  githubUrl: 'https://github.com/rayl13-sudo',
  resumeUrl: `${publicBase}resume.pdf`,
  resumePreviewUrl: `${publicBase}resume-preview.png`,
}

export const skillGroups = [
  { title: 'Languages', skills: ['Python', 'C++', 'JavaScript', 'SQL', 'HTML/CSS'] },
  { title: 'Backend', skills: ['FastAPI', 'REST APIs'] },
  { title: 'Databases', skills: ['PostgreSQL', 'SQLite', 'Supabase'] },
  { title: 'Tools & technologies', skills: ['Git', 'GitHub', 'Leaflet'] },
]

export const peterParker = {
  title: 'PeterParker',
  subtitle: 'UCI Parking Finder',
  description: 'A full-stack parking finder that brings campus parking information into a map-based experience for the UC Irvine community.',
  technologies: ['JavaScript', 'Leaflet', 'FastAPI', 'PostgreSQL', 'Supabase', 'REST APIs'],
  to: '/projects/peterparker',
  repositoryUrl: 'https://github.com/rayl13-sudo/PeterParker',
  campusMapUrl: `${publicBase}peterparker-campus-map.png`,
  mascotUrl: `${publicBase}peterparker-mascot.png`,
}

export const superCrawlerTechnologies = ['Python', 'SQLite', 'Concurrent workers', 'Deduplication']

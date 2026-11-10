import { Route, Routes } from 'react-router'
import { SiteLayout } from '../layouts/SiteLayout'
import { AboutPage } from '../pages/AboutPage'
import { ExperiencePage } from '../pages/ExperiencePage'
import { HomePage } from '../pages/HomePage'
import { ProjectsPage } from '../pages/ProjectsPage'
import { ResearchPage } from '../pages/ResearchPage'
import { ResumePage } from '../pages/ResumePage'
import { PeterParkerPage } from '../pages/projects/PeterParkerPage'
import { SuperCrawlerPage } from '../pages/projects/SuperCrawlerPage'

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="experience" element={<ExperiencePage />} />
        <Route path="research" element={<ResearchPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="projects/peterparker" element={<PeterParkerPage />} />
        <Route path="projects/supercrawler" element={<SuperCrawlerPage />} />
        <Route path="resume" element={<ResumePage />} />
      </Route>
    </Routes>
  )
}

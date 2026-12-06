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
import { pagePaths } from './pagePaths'

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path={pagePaths.about} element={<AboutPage />} />
        <Route path={pagePaths.experience} element={<ExperiencePage />} />
        <Route path={pagePaths.research} element={<ResearchPage />} />
        <Route path={pagePaths.projects} element={<ProjectsPage />} />
        <Route path={pagePaths.peterParker} element={<PeterParkerPage />} />
        <Route path={pagePaths.superCrawler} element={<SuperCrawlerPage />} />
        <Route path={pagePaths.resume} element={<ResumePage />} />
      </Route>
    </Routes>
  )
}

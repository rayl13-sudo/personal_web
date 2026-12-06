import { copyFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { pagePaths } from './src/app/pagePaths.ts'

function staticRouteEntries(): Plugin {
  return {
    name: 'portfolio-route-entries',
    apply: 'build',
    async writeBundle({ dir }) {
      if (!dir) return

      // GitHub Pages serves directory indexes. Each entry loads the same Router app.
      await Promise.all(Object.values(pagePaths).map(async (path) => {
        const directory = join(dir, path)
        await mkdir(directory, { recursive: true })
        await copyFile(join(dir, 'index.html'), join(directory, 'index.html'))
      }))
    },
  }
}

const pagesBasePath = process.env.PAGES_BASE_PATH || '/'

export default defineConfig({
  base: pagesBasePath.endsWith('/') ? pagesBasePath : `${pagesBasePath}/`,
  plugins: [react(), staticRouteEntries()],
})

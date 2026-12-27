import { useEffect, useState } from 'react'
import { BackToTop } from './components/BackToTop'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { bySlug } from './data/projects'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { ProjectPage } from './pages/ProjectPage'
import { single } from './utils/links'

/** "path" is '' for the home page, 'projects/<slug>' for a project, or '404'. */
export function App({ path = '' }) {
  const [hash, setHash] = useState('')
  useEffect(() => {
    if (!single) return
    const read = () => setHash(location.hash.slice(1))
    read()
    addEventListener('hashchange', read)
    return () => removeEventListener('hashchange', read)
  }, [])
  const project = bySlug(single ? hash : path.replace(/^projects\//, ''))
  useEffect(() => {
    if (!single || !hash) return
    if (project) scrollTo({ top: 0, behavior: 'instant' })
    else document.getElementById(hash)?.scrollIntoView()
  }, [hash, project])

  return (
    <>
      <Header onProject={Boolean(project)} />
      <main id="main" tabIndex={-1} className="outline-none">
        {project ? <ProjectPage key={project.slug} project={project} /> : path && !single ? <NotFound /> : <Home />}
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

import { useState } from 'react'
import { LeadCard, ProjectCard } from '../components/ProjectCards'
import { filters, groups, projects } from '../data/projects'

function Group({ id, title, children }) {
  return (
    <section aria-labelledby={`group-${id}`} className="mt-14 first:mt-0">
      <h3 id={`group-${id}`} className="mb-6 text-2xl">{title}</h3>
      {children}
    </section>
  )
}

function AllProjects() {
  const of = (id) => projects.filter((p) => p.group === id)
  const [lead, ...featured] = of('featured')
  const ai = of('ai')
  return (
    <>
      <Group {...groups[0]}>
        <LeadCard project={lead} />
        <div className="mt-6 grid gap-6 md:grid-cols-2">{featured.map((p) => <ProjectCard key={p.slug} project={p} large />)}</div>
      </Group>
      <Group {...groups[1]}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {ai.map((p, i) => <div key={p.slug} className={`grid ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'} ${i === 4 ? 'md:max-lg:col-span-2' : ''}`}><ProjectCard project={p} large={i < 2} /></div>)}
        </div>
      </Group>
      <Group {...groups[2]}>
        <div className="grid gap-6 md:grid-cols-2">{of('other').map((p) => <ProjectCard key={p.slug} project={p} large />)}</div>
      </Group>
    </>
  )
}

export function Projects() {
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? projects : projects.filter((p) => p.tags.includes(filter))
  return (
    <section id="projects" aria-labelledby="projects-title" className="section border-t border-line">
      <div className="wrap">
        <div className="reveal max-w-2xl">
          <h2 id="projects-title" className="h2">Projects</h2>
          <p className="mt-4 text-lg text-soft">Each page explains the problem, how the project works, what is finished and what is not.</p>
        </div>
        <div role="group" aria-label="Filter projects" className="mt-8 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className="min-h-11 rounded-lg border border-line px-4 font-semibold text-soft transition-colors hover:border-accent hover:text-ink aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-ink">{f}</button>
          ))}
        </div>
        <p role="status" className="mt-4 mb-8 text-soft">{shown.length} {shown.length === 1 ? 'project' : 'projects'}</p>
        {filter === 'All' ? <AllProjects /> : shown.length ? (
          <div className="grid gap-6 md:grid-cols-2">{shown.map((p) => <ProjectCard key={p.slug} project={p} large />)}</div>
        ) : <p>No project has this label yet.</p>}
      </div>
    </section>
  )
}

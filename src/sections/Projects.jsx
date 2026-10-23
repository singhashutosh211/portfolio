import { AnimatePresence } from 'framer-motion'
import { useMemo, useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import Section from '../components/Section'
import { projects } from '../data/content'
import { cn } from '../lib/utils'

export default function Projects() {
  const filters = useMemo(() => ['All', ...new Set(projects.map((project) => project.category))], [])
  const [active, setActive] = useState('All')
  const visible = active === 'All' ? projects : projects.filter((project) => project.category === active)

  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Projects"
      title="Selected work."
      description="Products and tools across analytics, infrastructure, and the small utilities I wished already existed."
    >
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {filters.map((filter) => {
          const selected = active === filter
          const filterId = `filter-${filter.toLowerCase().replace(/\s+/g, '-')}`
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              id={filterId}
              aria-selected={selected}
              aria-controls="project-grid"
              onClick={() => setActive(filter)}
              className={cn(
                'rounded-full border px-3.5 py-1.5 text-sm transition-colors',
                selected ? 'border-fg bg-fg text-bg' : 'border-line text-muted hover:text-fg',
              )}
            >
              {filter}
            </button>
          )
        })}
      </div>

      <div id="project-grid" role="tabpanel" aria-labelledby={`filter-${active.toLowerCase().replace(/\s+/g, '-')}`} className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <ProjectCard key={project.title} project={project} featured={project.featured && active === 'All'} />
          ))}
        </AnimatePresence>
        {visible.length === 0 ? (
          <p className="text-sm text-muted">Nothing in this category yet.</p>
        ) : null}
      </div>
    </Section>
  )
}

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '../lib/utils'

export default function ProjectCard({ project, featured = false }) {
  const reduce = useReducedMotion()

  return (
    <motion.article
      layout
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, y: 8 }}
      transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-fg/20 hover:[box-shadow:var(--shadow)]',
        featured && 'md:col-span-2 md:grid md:grid-cols-2',
      )}
    >
      <div className={cn('relative min-h-48 overflow-hidden', project.media, featured && 'md:min-h-full')}>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.18),transparent_42%)]" />
        <div className="absolute inset-x-5 top-5 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-white/60">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
        <p className="absolute bottom-5 left-6 font-serif text-5xl italic tracking-tight text-white/90 md:text-6xl">
          {project.mark}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h3 className="text-xl font-medium tracking-tight text-fg">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-pretty text-muted">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li key={item} className="rounded-full border border-line px-2.5 py-1 text-xs text-muted">
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex gap-5 text-sm font-medium">
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-fg transition-opacity hover:opacity-60"
            >
              Live
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
          {project.source ? (
            <a
              href={project.source}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-fg transition-opacity hover:opacity-60"
            >
              Source
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  )
}

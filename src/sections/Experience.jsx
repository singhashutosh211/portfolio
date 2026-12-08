import { Award, Briefcase, GraduationCap } from 'lucide-react'
import Section from '../components/Section'
import { experience } from '../data/content'

export default function Experience() {
  return (
    <Section
      id="experience"
      index="04"
      eyebrow="Experience"
      title="Where I have worked and studied."
      description="Software Engineer I at Deloitte, the internship before it, and the degree and certification behind the work."
    >
      <ol className="relative space-y-12 border-l border-line">
        {experience.map((item) => {
          const Icon = item.type === 'Education' ? GraduationCap : item.type === 'Certification' ? Award : Briefcase
          return (
            <li key={`${item.org}-${item.period}`} className="relative pl-8">
              <span
                className="absolute top-1.5 left-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-fg bg-bg"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-faint uppercase">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.type}
                  </p>
                  <h3 className="mt-2 text-xl font-medium tracking-tight">{item.role}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {item.org}
                    {item.location ? <span className="text-faint"> · {item.location}</span> : null}
                  </p>
                </div>
                <p className="shrink-0 text-sm text-faint sm:pt-7">{item.period}</p>
              </div>
              <ul className="mt-4 space-y-2">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-faint" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

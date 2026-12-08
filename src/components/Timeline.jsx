import { Award, Briefcase, GraduationCap } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { useMemo } from 'react'
import { cn } from '../lib/utils'

const ease = [0.22, 1, 0.36, 1]

const months = {
  january: 0,
  february: 1,
  march: 2,
  april: 3,
  may: 4,
  june: 5,
  july: 6,
  august: 7,
  september: 8,
  october: 9,
  november: 10,
  december: 11,
}

const icons = {
  Education: GraduationCap,
  Certification: Award,
}

export default function Timeline({ items }) {
  const reduce = useReducedMotion()
  const entries = useMemo(() => chronological(items), [items])

  return (
    <ol className="relative">
      <span className="absolute top-6 bottom-6 left-[5px] w-px bg-line" aria-hidden="true" />
      {entries.map((item, index) => {
        const Icon = icons[item.type] ?? Briefcase
        const current = /present/i.test(item.period)
        return (
          <motion.li
            key={`${item.type}-${item.org}-${item.period}`}
            className="relative pb-5 pl-10 last:pb-0"
            initial={reduce ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{
              duration: reduce ? 0 : 0.65,
              ease,
              delay: reduce ? 0 : Math.min(index, 2) * 0.06,
            }}
          >
            <span
              className={cn(
                'absolute top-6 left-[5px] h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2',
                current ? 'border-accent bg-accent' : 'border-fg bg-bg',
              )}
              aria-hidden="true"
            />
            <article className="rounded-2xl border border-line bg-surface px-5 py-6 md:px-7">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                <div className="min-w-0">
                  <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-faint uppercase">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.type}
                  </p>
                  <h3 className="mt-2 text-xl font-medium tracking-tight text-fg">{item.role}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {item.org}
                    {item.location ? <span className="text-faint"> · {item.location}</span> : null}
                  </p>
                </div>
                <p className="order-first shrink-0 font-serif text-lg leading-none text-fg italic sm:order-none sm:pt-1 sm:text-right">
                  {item.period}
                </p>
              </div>
              {item.points.length === 1 ? (
                <p className="mt-4 text-sm leading-relaxed text-pretty text-muted">{item.points[0]}</p>
              ) : (
                <ul className="mt-4 space-y-2">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-faint" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </motion.li>
        )
      })}
    </ol>
  )
}

function chronological(items) {
  return items
    .map((item, index) => ({ item, index, start: startOf(item.period) }))
    .sort((a, b) => a.start - b.start || a.index - b.index)
    .map(({ item }) => item)
}

function startOf(period) {
  const start = String(period).split(/\s+[—–-]\s+/)[0].trim()
  const monthYear = start.match(/^([A-Za-z]+)\s+(\d{4})$/)
  if (monthYear) {
    const month = months[monthYear[1].toLowerCase()] ?? 0
    return new Date(Number(monthYear[2]), month, 1).getTime()
  }
  const year = start.match(/(\d{4})/)
  return year ? new Date(Number(year[1]), 0, 1).getTime() : 0
}

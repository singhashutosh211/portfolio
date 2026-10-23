import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../lib/utils'

const ease = [0.22, 1, 0.36, 1]

export default function Section({ id, index, eyebrow, title, description, children, className }) {
  const reduce = useReducedMotion()

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('scroll-mt-24 py-24 md:py-32', className)}>
      <div className="container-page">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -80px 0px' }}
          transition={{ duration: reduce ? 0 : 0.7, ease }}
        >
          <header className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-faint">
              <span className="text-fg/80">{index}</span>
              <span className="px-2" aria-hidden="true">
                /
              </span>
              {eyebrow}
            </p>
            <h2
              id={`${id}-title`}
              className="mt-4 text-3xl font-medium tracking-tight text-balance text-fg md:text-4xl"
            >
              {title}
            </h2>
            {description ? (
              <p className="mt-4 text-base leading-relaxed text-pretty text-muted md:text-lg">{description}</p>
            ) : null}
          </header>
          <div className="mt-12 md:mt-16">{children}</div>
        </motion.div>
      </div>
    </section>
  )
}

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import Button from '../components/Button'
import { profile } from '../data/content'
import { asset } from '../lib/utils'

const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  const reduce = useReducedMotion()
  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.08, delayChildren: reduce ? 0 : 0.05 },
    },
  }
  const item = {
    hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.7, ease } },
  }

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="hero-glow absolute inset-0" />
        <div className="hero-grid absolute inset-0 opacity-80" />
        <motion.div
          className="absolute -top-24 right-[-10%] hidden h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-3xl sm:block"
          animate={reduce ? undefined : { x: [0, -28, 0], y: [0, 36, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-[-8rem] left-[-6rem] hidden h-72 w-72 rounded-full bg-accent/10 blur-3xl md:block"
          animate={reduce ? undefined : { x: [0, 24, 0], y: [0, -20, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="container-page relative w-full pt-28 pb-20">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1 text-xs font-medium text-muted backdrop-blur"
          >
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            {profile.availability}
          </motion.p>

          <div className="mt-7 flex flex-col-reverse items-start gap-6 sm:mt-8 sm:flex-row sm:items-center sm:gap-10 lg:gap-14">
            <div className="min-w-0">
              <motion.h1
                variants={item}
                className="font-serif text-[clamp(3.25rem,9vw,6.5rem)] leading-[0.9] tracking-[-0.035em] text-fg italic"
              >
                <span className="block">{profile.firstName}</span>
                <span className="block">{profile.lastName}.</span>
              </motion.h1>
              <motion.p variants={item} className="mt-5 text-lg font-medium tracking-tight text-fg md:text-xl">
                {profile.role}
              </motion.p>
            </div>

            {profile.photo ? (
              <motion.div variants={item} className="shrink-0">
                <div className="h-40 w-32 overflow-hidden rounded-3xl border border-line shadow-[var(--shadow)] sm:h-52 sm:w-40 lg:h-72 lg:w-56">
                  <img
                    src={asset(profile.photo)}
                    alt={`${profile.name}, ${profile.role}`}
                    className="h-full w-full object-cover object-[center_20%]"
                  />
                </div>
              </motion.div>
            ) : null}
          </div>

          <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted md:text-lg">
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="#projects" className="w-full sm:w-auto">
              View Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href={asset(profile.resume)} download variant="secondary" className="w-full sm:w-auto">
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </Button>
          </motion.div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[11px] font-medium tracking-[0.22em] text-faint uppercase lg:flex"
      >
        Scroll
        <span className="h-10 w-px bg-line" aria-hidden="true" />
      </a>
    </section>
  )
}

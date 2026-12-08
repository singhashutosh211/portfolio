import { useEffect, useState } from 'react'
import { profile, socials } from '../data/content'
import { loadGithubStats } from '../lib/github'

const cards = [
  { key: 'repos', label: 'Repos' },
  { key: 'stars', label: 'Stars' },
  { key: 'followers', label: 'Followers' },
  { key: 'contributions', label: 'Contributions' },
]

const numberFormat = new Intl.NumberFormat('en-US')

export default function GithubStats() {
  const username = profile.github
  const profileUrl = socials.find((link) => link.icon === 'github')?.href ?? `https://github.com/${username}`
  const [stats, setStats] = useState(null)
  const [status, setStatus] = useState('loading')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    loadGithubStats(username).then(
      (next) => {
        if (!active) return
        setStats(next)
        setStatus('ready')
      },
      () => {
        if (!active) return
        setStats(null)
        setStatus('error')
      },
    )
    return () => {
      active = false
    }
  }, [username, attempt])

  return (
    <div className="mt-10">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-xs font-medium tracking-[0.22em] text-faint uppercase">GitHub</p>
        <a
          href={profileUrl}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-muted underline-offset-4 transition-colors hover:text-fg hover:underline"
        >
          {username}
        </a>
      </div>

      {status === 'error' ? (
        <div className="mt-4 rounded-2xl border border-line bg-surface px-5 py-6" role="alert">
          <p className="text-sm text-muted">GitHub stats are unavailable right now.</p>
          <button
            type="button"
            onClick={() => {
              setStatus('loading')
              setAttempt((value) => value + 1)
            }}
            className="mt-4 text-sm font-medium text-fg underline underline-offset-4"
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          <dl className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-busy={status === 'loading'}>
            {cards.map((card) => (
              <div key={card.key} className="rounded-2xl border border-line bg-surface px-5 py-6">
                {status === 'loading' ? (
                  <>
                    <div className="h-10 w-16 rounded-md bg-surface-2 motion-safe:animate-pulse" />
                    <div className="mt-3 h-4 w-24 rounded bg-surface-2 motion-safe:animate-pulse" />
                  </>
                ) : (
                  <>
                    <dd className="font-serif text-4xl leading-none text-fg italic">
                      {formatStat(stats?.[card.key])}
                    </dd>
                    <dt className="mt-3 text-sm text-muted">{card.label}</dt>
                  </>
                )}
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-faint">
            {status === 'loading' ? (
              <span className="sr-only">Loading GitHub stats.</span>
            ) : (
              'Public profile. Contributions are from the past year.'
            )}
          </p>
        </>
      )}
    </div>
  )
}

function formatStat(value) {
  if (typeof value !== 'number') return '—'
  return numberFormat.format(value)
}

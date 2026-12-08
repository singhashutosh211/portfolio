import { useState } from 'react'
import { requestIntro } from '../lib/profileApi'
import Button from './Button'

const choices = [
  { id: 'recruiter', label: 'For a recruiter' },
  { id: 'collaborator', label: 'For a collaborator' },
]

export default function IntroRequest() {
  const [audience, setAudience] = useState(null)
  const [status, setStatus] = useState('idle')
  const [intro, setIntro] = useState('')

  async function request(nextAudience) {
    setAudience(nextAudience)
    setStatus('loading')
    try {
      const data = await requestIntro(nextAudience)
      setIntro(data.intro)
      setStatus('ready')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="mt-10">
      <p className="text-sm text-muted">Short intro</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {choices.map((choice) => (
          <Button
            key={choice.id}
            variant="secondary"
            disabled={status === 'loading'}
            onClick={() => request(choice.id)}
          >
            {status === 'loading' && audience === choice.id ? 'Writing…' : choice.label}
          </Button>
        ))}
      </div>
      {status === 'ready' ? <p className="mt-4 max-w-md text-sm leading-relaxed text-pretty text-fg">{intro}</p> : null}
      {status === 'error' ? (
        <p className="mt-4 text-sm text-muted" role="alert">
          The intro didn’t load.{' '}
          <button
            type="button"
            className="font-medium text-fg underline underline-offset-4"
            onClick={() => request(audience)}
          >
            Try again
          </button>
        </p>
      ) : null}
    </div>
  )
}

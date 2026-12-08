import { Send } from 'lucide-react'
import { useId, useState } from 'react'
import Button from '../components/Button'
import IntroRequest from '../components/IntroRequest'
import Section from '../components/Section'
import SocialLinks from '../components/SocialLinks'
import { profile } from '../data/content'

const empty = { name: '', email: '', message: '' }

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (values.message.trim().length < 10) errors.message = 'Message should be at least 10 characters.'
  return errors
}

export default function Contact() {
  const baseId = useId()
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [formError, setFormError] = useState('')

  const onChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    setFormError('')
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setStatus('sending')
    setFormError('')
    try {
      const response = await fetch(`https://formspree.io/f/${profile.formspreeFormId}`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      })
      if (!response.ok) throw new Error('Formspree rejected the message.')
      setStatus('sent')
      setValues(empty)
    } catch {
      setStatus('idle')
      setFormError('The message did not send. Email me directly instead.')
    }
  }

  return (
    <Section
      id="contact"
      index="06"
      eyebrow="Contact"
      title="Let’s build something considered."
      description="A question about the work, or something you want to talk through? Send a note."
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-sm text-muted">Email</p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-2 inline-block text-lg text-fg underline decoration-line underline-offset-4 transition-colors hover:decoration-fg"
          >
            {profile.email}
          </a>
          <p className="mt-6 text-sm text-muted">Phone</p>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="mt-2 inline-block text-fg">
            {profile.phone}
          </a>
          {profile.location ? (
            <>
              <p className="mt-6 text-sm text-muted">Location</p>
              <p className="mt-2 text-fg">{profile.location}</p>
            </>
          ) : null}
          <SocialLinks className="mt-8" />
          <IntroRequest />
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-line bg-surface p-6 md:p-8">
            {status === 'sent' ? (
              <div role="status" className="py-8">
                <p className="font-serif text-3xl italic">Thanks for the note.</p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                  I have the note. I will reply to the email you used, or you can reach me at{' '}
                  <a href={`mailto:${profile.email}`} className="text-fg underline underline-offset-4">
                    {profile.email}
                  </a>
                  .
                </p>
                <Button className="mt-8" onClick={() => setStatus('idle')}>
                  Write another
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    id={`${baseId}-name`}
                    label="Name"
                    name="name"
                    autoComplete="name"
                    value={values.name}
                    error={errors.name}
                    onChange={onChange}
                  />
                  <Field
                    id={`${baseId}-email`}
                    label="Email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    error={errors.email}
                    onChange={onChange}
                  />
                </div>
                <div className="mt-4">
                  <Field
                    id={`${baseId}-message`}
                    label="Message"
                    name="message"
                    value={values.message}
                    error={errors.message}
                    onChange={onChange}
                    multiline
                  />
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs text-faint">Goes to my inbox.</p>
                    {formError ? (
                      <p className="mt-2 text-sm text-danger" role="alert">
                        {formError}{' '}
                        <a href={`mailto:${profile.email}`} className="underline underline-offset-4">
                          {profile.email}
                        </a>
                      </p>
                    ) : null}
                  </div>
                  <Button
                  type="submit"
                  disabled={status === 'sending'}
                  aria-busy={status === 'sending'}
                  className="w-full sm:w-auto"
                >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {status === 'sending' ? 'Sending…' : 'Send message'}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </Section>
  )
}

function Field({ id, label, name, error, multiline = false, ...props }) {
  const inputClass =
    'w-full rounded-xl border border-line bg-bg px-3.5 py-3 text-base text-fg outline-none transition-colors placeholder:text-faint'

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {multiline ? (
        <textarea id={id} name={name} rows={6} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} className={inputClass} {...props} />
      ) : (
        <input id={id} name={name} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} className={inputClass} {...props} />
      )}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  )
}

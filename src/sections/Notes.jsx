import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import Section from '../components/Section'
import { formatNoteDate, notes } from '../lib/notes'

function slugFromHash() {
  const hash = window.location.hash.replace(/^#/, '')
  if (!hash.startsWith('notes')) return null
  const slug = decodeURIComponent(hash.slice('notes'.length).replace(/^\//, ''))
  return slug || null
}

export default function Notes() {
  const [slug, setSlug] = useState(slugFromHash)

  useEffect(() => {
    const sync = () => setSlug(slugFromHash())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const post = notes.find((note) => note.slug === slug) ?? null

  return (
    <Section
      id="notes"
      index="05"
      eyebrow="Notes"
      title="Notes from the work."
      description="Short write-ups, loaded from markdown when the site is built."
    >
      {post ? <NotePost post={post} /> : <NoteList />}
    </Section>
  )
}

function NoteList() {
  if (notes.length === 0) {
    return <p className="text-sm text-muted">No notes yet.</p>
  }

  return (
    <ul className="border-t border-line">
      {notes.map((note) => (
        <li key={note.slug} className="border-b border-line">
          <a href={`#notes/${note.slug}`} className="group block py-7">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-xl font-medium tracking-tight text-fg group-hover:underline group-hover:underline-offset-4">
                {note.title}
              </h3>
              <time dateTime={note.date} className="shrink-0 text-sm text-faint">
                {formatNoteDate(note.date)}
              </time>
            </div>
            {note.summary ? <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{note.summary}</p> : null}
          </a>
        </li>
      ))}
    </ul>
  )
}

function NotePost({ post }) {
  return (
    <article>
      <a href="#notes" className="text-sm text-muted transition-colors hover:text-fg">
        All notes
      </a>
      <time dateTime={post.date} className="mt-8 block text-sm text-faint">
        {formatNoteDate(post.date)}
      </time>
      <h3 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight text-fg italic md:text-5xl">{post.title}</h3>
      <div className="note-body mt-8 max-w-2xl">
        <ReactMarkdown
          components={{
            a: ({ href, children }) => {
              const external = typeof href === 'string' && /^https?:/.test(href)
              return (
                <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
                  {children}
                </a>
              )
            },
          }}
        >
          {post.body}
        </ReactMarkdown>
      </div>
    </article>
  )
}

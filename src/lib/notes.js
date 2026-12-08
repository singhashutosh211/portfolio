const files = import.meta.glob('../../content/notes/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function parseNote(raw) {
  const text = String(raw).replace(/^\uFEFF/, '')
  if (!text.startsWith('---')) return { data: {}, content: text.trim() }
  const end = text.indexOf('\n---', 3)
  if (end === -1) return { data: {}, content: text.trim() }
  const data = {}
  for (const line of text.slice(4, end).split('\n')) {
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    if (!match) continue
    const value = match[2].trim().replace(/^["']|["']$/g, '')
    data[match[1]] = value
  }
  return { data, content: text.slice(end + 4).trim() }
}

export const notes = Object.entries(files)
  .map(([path, raw]) => {
    const { data, content } = parseNote(raw)
    const slug = path.split('/').pop().replace(/\.md$/, '')
    return {
      slug,
      title: data.title || slug,
      date: data.date || '',
      summary: data.summary || '',
      body: content,
    }
  })
  .sort((a, b) => b.date.localeCompare(a.date))

export function formatNoteDate(value) {
  if (!value) return ''
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

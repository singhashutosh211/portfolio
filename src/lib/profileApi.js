export function profileApiUrl(path) {
  const configured = String(import.meta.env.VITE_PROFILE_API_URL || '').replace(/\/$/, '')
  return `${configured}/api/${String(path).replace(/^\//, '')}`
}

export async function requestIntro(audience) {
  const response = await fetch(profileApiUrl('intro'), {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ audience }),
  })
  const data = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(data?.error || 'Intro request failed.')
  }
  if (typeof data?.intro !== 'string') throw new Error('Intro request failed.')
  return data
}

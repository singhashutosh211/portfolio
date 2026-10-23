export function cn(...parts) {
  return parts.filter(Boolean).join(' ')
}

export function asset(path) {
  if (!path) return ''
  if (/^(https?:|mailto:|#)/.test(path)) return path
  const base = import.meta.env.BASE_URL ?? '/'
  return `${base}${String(path).replace(/^\//, '')}`
}

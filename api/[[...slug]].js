import { profile, socials } from '../src/data/content.js'

const audiences = ['recruiter', 'collaborator']

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
}

export function dispatch({ method, segments = [], body = null }) {
  const route = segments.filter(Boolean).join('/')
  const verb = String(method || 'GET').toUpperCase()

  if (verb === 'OPTIONS') return { status: 204, body: null }

  if (route === 'health') {
    if (verb !== 'GET') return methodNotAllowed()
    return { status: 200, body: { ok: true } }
  }

  if (route === 'profile') {
    if (verb !== 'GET') return methodNotAllowed()
    return { status: 200, body: profileSummary() }
  }

  if (route === 'availability') {
    if (verb !== 'GET') return methodNotAllowed()
    return { status: 200, body: { availability: profile.availability } }
  }

  if (route === 'intro') {
    if (verb !== 'POST') return methodNotAllowed()
    return introResponse(body)
  }

  return { status: 404, body: { error: 'Not found.' } }
}

export default function handler(req, res) {
  const result = dispatch({
    method: req.method,
    segments: segmentsFromRequest(req),
    body: parseBody(req.body),
  })
  for (const [key, value] of Object.entries(cors)) res.setHeader(key, value)
  if (result.status === 204) {
    res.status(204).end()
    return
  }
  res.status(result.status).json(result.body)
}

function profileSummary() {
  return {
    name: profile.name,
    role: profile.role,
    tagline: profile.tagline,
    availability: profile.availability,
    github: profile.github,
    links: {
      github: link('github'),
      linkedin: link('linkedin'),
    },
  }
}

function introResponse(body) {
  if (body?.__invalid) return { status: 400, body: { error: 'Request body must be JSON.' } }
  const audience = body?.audience ?? 'recruiter'
  if (!audiences.includes(audience)) {
    return { status: 400, body: { error: 'audience must be recruiter or collaborator.' } }
  }
  return { status: 200, body: { audience, intro: introFor(audience) } }
}

function introFor(audience) {
  const { name, role, availability, tagline } = profile
  if (audience === 'collaborator') {
    return `${name} is a ${role} (${availability}). ${tagline}`
  }
  return `${name} is a ${role}. ${availability}. ${tagline}`
}

function link(icon) {
  return socials.find((item) => item.icon === icon)?.href ?? ''
}

function methodNotAllowed() {
  return { status: 405, body: { error: 'Method not allowed.' } }
}

function segmentsFrom(slug) {
  if (Array.isArray(slug)) return slug
  if (typeof slug === 'string' && slug) return [slug]
  return []
}

function segmentsFromRequest(req) {
  const fromQuery = segmentsFrom(req.query?.slug)
  if (fromQuery.length) return fromQuery
  const headerPath =
    req.headers?.['x-invoke-path'] || req.headers?.['x-vercel-original-url'] || req.headers?.['x-forwarded-uri'] || ''
  const raw = headerPath || req.url || ''
  const path = String(Array.isArray(raw) ? raw[0] : raw).split('?')[0]
  return path.replace(/^\/api\/?/, '').replace(/^\//, '').split('/').filter(Boolean)
}

function parseBody(body) {
  if (body == null || body === '') return null
  if (typeof body === 'string' || Buffer.isBuffer(body)) {
    const raw = Buffer.isBuffer(body) ? body.toString('utf8') : body
    if (!raw) return null
    try {
      return JSON.parse(raw)
    } catch {
      return { __invalid: true }
    }
  }
  return body
}

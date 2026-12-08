/**
 * Public GitHub stats for a static site.
 *
 * Repos, followers, and stars come from api.github.com. That API allows
 * browser requests and does not need a token for public data.
 *
 * Contribution totals are not on the public REST API. GraphQL can return
 * them, but only with a token, which a public GitHub Pages site should not
 * ship. The past-year total is read from the public contribution calendar
 * instead (github-contributions-api), which sends CORS headers and needs
 * no token.
 */

const GITHUB_HEADERS = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
}

const CACHE_TTL_MS = 15 * 60 * 1000
const inflight = new Map()

export function loadGithubStats(username) {
  const cached = readCache(username)
  if (cached) return Promise.resolve(cached)

  const pending = inflight.get(username)
  if (pending) return pending

  const request = fetchGithubStats(username)
    .then((stats) => {
      if (Object.values(stats).every((value) => value != null)) writeCache(username, stats)
      return stats
    })
    .finally(() => {
      inflight.delete(username)
    })

  inflight.set(username, request)
  return request
}

async function fetchGithubStats(username) {
  const [userResult, starsResult, contributionsResult] = await Promise.allSettled([
    fetchUser(username),
    fetchStarCount(username),
    fetchContributionCount(username),
  ])

  const user = userResult.status === 'fulfilled' ? userResult.value : null
  const stats = {
    repos: user ? user.public_repos : null,
    followers: user ? user.followers : null,
    stars: starsResult.status === 'fulfilled' ? starsResult.value : null,
    contributions: contributionsResult.status === 'fulfilled' ? contributionsResult.value : null,
  }

  if (Object.values(stats).every((value) => value == null)) {
    throw new Error('GitHub stats are unavailable.')
  }

  return stats
}

async function fetchUser(username) {
  const response = await fetch(githubUrl(`/users/${encodeURIComponent(username)}`), {
    headers: GITHUB_HEADERS,
  })
  if (!response.ok) throw new Error('GitHub profile is unavailable.')
  const user = await response.json()
  return {
    public_repos: numberOrNull(user.public_repos),
    followers: numberOrNull(user.followers),
  }
}

async function fetchStarCount(username) {
  let url = githubUrl(`/users/${encodeURIComponent(username)}/repos?per_page=100&type=owner`)
  let stars = 0

  for (let page = 0; page < 5 && url; page += 1) {
    const response = await fetch(url, { headers: GITHUB_HEADERS })
    if (!response.ok) throw new Error('GitHub repositories are unavailable.')
    const repos = await response.json()
    if (!Array.isArray(repos)) throw new Error('GitHub repositories are unavailable.')
    stars += repos.reduce((sum, repo) => sum + (Number(repo.stargazers_count) || 0), 0)
    url = nextLink(response.headers.get('Link'))
  }

  return stars
}

async function fetchContributionCount(username) {
  const response = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
    { headers: { Accept: 'application/json' } },
  )
  if (!response.ok) throw new Error('GitHub contributions are unavailable.')
  const data = await response.json()
  const total = data?.total?.lastYear
  if (typeof total !== 'number') throw new Error('GitHub contributions are unavailable.')
  return total
}

function githubUrl(path) {
  return `https://api.github.com${path}`
}

function nextLink(header) {
  if (!header) return null
  const part = header.split(',').find((entry) => entry.includes('rel="next"'))
  const match = part?.match(/<([^>]+)>/)
  return match ? match[1] : null
}

function numberOrNull(value) {
  return typeof value === 'number' ? value : null
}

function cacheKey(username) {
  return `github-stats:${username}`
}

function readCache(username) {
  try {
    const raw = sessionStorage.getItem(cacheKey(username))
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed?.savedAt || Date.now() - parsed.savedAt > CACHE_TTL_MS) return null
    return parsed.stats ?? null
  } catch {
    return null
  }
}

function writeCache(username, stats) {
  try {
    sessionStorage.setItem(cacheKey(username), JSON.stringify({ savedAt: Date.now(), stats }))
  } catch {
    // Private browsing can block sessionStorage. The page still shows fresh data.
  }
}

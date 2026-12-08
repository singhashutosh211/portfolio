import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { dispatch } from './api/[[...slug]].js'

// Relative asset paths so the same build works on GitHub Pages
// for a user site (username.github.io) and a project site
// (username.github.io/repository).
export default defineConfig({
  plugins: [react(), tailwindcss(), profileApi()],
  base: './',
})

function profileApi() {
  return {
    name: 'profile-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split('?')[0] ?? ''
        if (path !== '/api' && !path.startsWith('/api/')) return next()
        try {
          const segments = path.replace(/^\/api\/?/, '').split('/').filter(Boolean)
          const body = req.method === 'POST' ? await readJson(req) : null
          const result = dispatch({ method: req.method, segments, body })
          res.statusCode = result.status
          res.setHeader('Access-Control-Allow-Origin', '*')
          res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
          res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept')
          if (result.status === 204) {
            res.end()
            return
          }
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(JSON.stringify(result.body))
        } catch (error) {
          next(error)
        }
      })
    },
  }
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8')
      if (!raw) {
        resolve(null)
        return
      }
      try {
        resolve(JSON.parse(raw))
      } catch {
        resolve({ __invalid: true })
      }
    })
    req.on('error', reject)
  })
}

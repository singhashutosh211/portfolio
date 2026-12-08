import { createContext } from 'react'

export const ThemeContext = createContext(null)

export const THEME_KEY = 'theme'
export const THEME_SOURCE_KEY = 'theme-source'

export function systemTheme() {
  const dark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return dark ? 'dark' : 'light'
}

export function readManualTheme() {
  try {
    if (localStorage.getItem(THEME_SOURCE_KEY) !== 'manual') return null
    const value = localStorage.getItem(THEME_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

export function storeManualTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme)
    localStorage.setItem(THEME_SOURCE_KEY, 'manual')
  } catch {
    // Storage can be blocked in private browsing. The choice still applies for this visit.
  }
}

export function applyDocumentTheme(theme) {
  const dark = theme !== 'light'
  const root = document.documentElement
  root.classList.toggle('dark', dark)
  root.style.colorScheme = dark ? 'dark' : 'light'
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', dark ? '#070708' : '#f6f6f7')
}

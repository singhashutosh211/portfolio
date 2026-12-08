import { useEffect, useRef, useState } from 'react'
import { ThemeContext, applyDocumentTheme, readManualTheme, storeManualTheme, systemTheme } from './theme'

export function ThemeProvider({ children }) {
  const manual = useRef(readManualTheme() != null)
  const [theme, setTheme] = useState(() => readManualTheme() ?? systemTheme())

  useEffect(() => {
    applyDocumentTheme(theme)
  }, [theme])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      if (manual.current) return
      setTheme(media.matches ? 'dark' : 'light')
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const toggle = () => {
    setTheme((current) => {
      const next = current === 'light' ? 'dark' : 'light'
      manual.current = true
      storeManualTheme(next)
      return next
    })
  }

  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>
}

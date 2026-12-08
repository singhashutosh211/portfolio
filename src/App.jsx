import { ThemeProvider } from './context/ThemeContext.jsx'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import About from './sections/About'
import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Hero from './sections/Hero'
import Notes from './sections/Notes'
import Projects from './sections/Projects'
import Skills from './sections/Skills'

export default function App() {
  return (
    <ThemeProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Notes />
        <Contact />
      </main>
      <Footer />
    </ThemeProvider>
  )
}

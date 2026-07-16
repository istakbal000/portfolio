import { lazy, Suspense } from 'react'
import { HelmetProvider } from 'react-helmet-async'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AnimatedCursor from './components/AnimatedCursor'
import ScrollProgress from './components/ScrollProgress'

// Lazy load sections for performance
const Hero         = lazy(() => import('./sections/Hero'))
const About        = lazy(() => import('./sections/About'))
const Skills       = lazy(() => import('./sections/Skills'))
const Experience   = lazy(() => import('./sections/Experience'))
const Projects     = lazy(() => import('./sections/Projects'))
const Achievements = lazy(() => import('./sections/Achievements'))
const Education    = lazy(() => import('./sections/Education'))
const Contact      = lazy(() => import('./sections/Contact'))

const Loader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="relative h-10 w-10">
      <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-primary" />
      <div className="absolute inset-1 animate-spin rounded-full border-2 border-transparent border-t-accent [animation-direction:reverse] [animation-duration:0.7s]" />
    </div>
  </div>
)

function App() {
  return (
    <HelmetProvider>
      <div className="relative min-h-screen bg-background font-sans antialiased">
        <AnimatedCursor />
        <ScrollProgress />
        <Navbar />

        <main className="flex flex-col relative z-10">
          <Suspense fallback={<Loader />}>
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Achievements />
            <Education />
            <Contact />
          </Suspense>
        </main>

        <Footer />
      </div>
    </HelmetProvider>
  )
}

export default App

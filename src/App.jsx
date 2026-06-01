import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Cursor from './components/Cursor'
import Intro from './components/Intro'
import NameReveal from './components/NameReveal'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import { Experience, Projects, Certifications, Education, Contact, Footer } from './components/Sections'

// Phase: 'intro' → 'reveal' → 'main'
export default function App() {
  const [phase, setPhase] = useState('intro')

  return (
    <>
      <Cursor />

      <AnimatePresence mode="wait">
        {phase === 'intro' && (
          <Intro key="intro" onDone={() => setPhase('reveal')} />
        )}
        {phase === 'reveal' && (
          <NameReveal key="reveal" onEnter={() => setPhase('main')} />
        )}
      </AnimatePresence>

      {phase === 'main' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Navbar />
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Certifications />
          <Education />
          <Contact />
          <Footer />
        </motion.div>
      )}
    </>
  )
}

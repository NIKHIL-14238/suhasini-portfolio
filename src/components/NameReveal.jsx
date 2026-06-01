import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ThornReveal } from './ThornSVG'

export default function NameReveal({ onEnter }) {
  const [draw, setDraw] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setDraw(true), 300)
    return () => clearTimeout(t)
  }, [])

  return (
    <motion.div
      className="fixed inset-0 z-[1500] flex items-center justify-center"
      style={{ background: '#fafaf8' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <ThornReveal side="left" draw={draw} />
      <ThornReveal side="right" draw={draw} />

      <div className="relative text-center w-full max-w-3xl px-10">
        <p className="font-mono text-[10px] tracking-[6px] mb-8" style={{ color: '#9a8aa0' }}>
          PRESENTING
        </p>

        <h1
          className="font-bebas animate-typewriter"
          style={{ fontSize: 'clamp(56px,11vw,130px)', letterSpacing: '6px', color: '#1a1018', lineHeight: 1 }}
        >
          SUHASINI BHOSALE
        </h1>

        <div className="animate-inkline mx-auto mt-6" />

        <p
          className="font-serif italic animate-fadeup-1 mt-3"
          style={{ fontSize: 'clamp(16px,2.5vw,24px)', color: '#9a8aa0' }}
        >
          Web Developer · Full Stack · IoT Engineer
        </p>

        <motion.button
          className="btn-shadow mt-10 px-12 py-3.5 font-mono text-[11px] tracking-[4px] border-none"
          style={{ background: '#1a1018', color: '#f5f0e0', opacity: 0, animation: 'fadeUp .5s ease 2s forwards' }}
          onClick={onEnter}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          data-hover
        >
          ENTER PORTFOLIO ›
        </motion.button>
      </div>
    </motion.div>
  )
}

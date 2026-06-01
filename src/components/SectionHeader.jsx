import { useReveal } from '../hooks/useReveal'
import { motion } from 'framer-motion'

export default function SectionHeader({ num, title, kr }) {
  const { ref, visible } = useReveal()
  return (
    <motion.div
      ref={ref}
      className="flex items-baseline gap-5 mb-14 pb-4"
      style={{ borderBottom: '2px solid #1a1018' }}
      initial={{ opacity: 0, y: 28 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7 }}
    >
      <span className="font-bebas text-[40px] leading-none" style={{ color: '#c4b0c8' }}>{num}</span>
      <h2 className="font-bebas text-[clamp(32px,5vw,56px)] tracking-[3px] text-ink leading-none">{title}</h2>
      <span className="font-serif italic text-[14px] ml-auto" style={{ color: '#9a8aa0' }}>{kr}</span>
    </motion.div>
  )
}

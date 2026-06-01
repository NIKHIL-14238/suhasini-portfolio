import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import SectionHeader from './SectionHeader'
import { data } from '../data/portfolio'

function SkillCard({ skill, delay = 0 }) {
  const { ref, visible } = useReveal()
  const barRef = useRef(null)

  useEffect(() => {
    if (visible && barRef.current) {
      setTimeout(() => { barRef.current.style.width = skill.level + '%' }, 200)
    }
  }, [visible, skill.level])

  return (
    <motion.div
      ref={ref}
      className="skill-card-wrap relative p-9 cursor-none transition-colors duration-300"
      style={{ background: '#fafaf8' }}
      initial={{ opacity: 0, y: 28 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay }}
      onMouseEnter={e => e.currentTarget.style.background = '#f5f0e0'}
      onMouseLeave={e => e.currentTarget.style.background = '#fafaf8'}
      data-hover
    >
      <div className="skill-left-bar" />

      <div className="flex items-center gap-3 mb-4">
        <div className="w-11 h-11 flex items-center justify-center text-lg flex-shrink-0" style={{ border: '2px solid #1a1018', background: '#f5f0e0' }}>
          {skill.icon}
        </div>
        <span className="font-bebas text-[26px] tracking-[2px] text-ink">{skill.name}</span>
      </div>

      <p className="font-serif italic mb-4" style={{ fontSize: '15px', color: '#6a5a68', lineHeight: 1.6 }}>{skill.desc}</p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {skill.tags.map(t => (
          <span key={t} className="font-mono text-[8px] tracking-[2px] px-2.5 py-1" style={{ border: '1.5px solid #1a1018', color: '#1a1018', transition: 'all .2s' }}>{t}</span>
        ))}
      </div>

      <div className="h-[3px] mt-4" style={{ background: '#e0dcd8' }}>
        <div ref={barRef} className="skill-bar-fill" />
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section" style={{ borderBottom: '3px solid #1a1018', background: '#f5f0e0' }}>
      <div className="max-w-[1200px] mx-auto px-10 py-20">
        <SectionHeader num="02" title="SKILLS" kr="기술" />
        <div className="grid grid-cols-2 panel-border" style={{ gap: '0' }}>
          {data.skills.map((sk, i) => (
            <div
              key={sk.name}
              style={{
                borderRight: i % 2 === 0 ? '2px solid #1a1018' : 'none',
                borderBottom: i < 2 ? '2px solid #1a1018' : 'none',
              }}
            >
              <SkillCard skill={sk} delay={i * 0.1} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

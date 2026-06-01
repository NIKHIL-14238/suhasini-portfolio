import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import SectionHeader from './SectionHeader'
import { data } from '../data/portfolio'

/* ── EXPERIENCE ── */
export function Experience() {
  const { ref, visible } = useReveal()
  const exp = data.experience[0]
  return (
    <section id="experience" className="section" style={{ borderBottom: '3px solid #1a1018', background: '#fafaf8' }}>
      <div className="max-w-[1200px] mx-auto px-10 py-20">
        <SectionHeader num="03" title="EXPERIENCE" kr="경험" />
        <motion.div
          ref={ref}
          className="panel-border overflow-hidden"
          style={{ background: '#f5f0e0' }}
          initial={{ opacity: 0, y: 32 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Header bar */}
          <div className="grid px-7 py-5" style={{ background: '#1a1018', color: '#f5f0e0', gridTemplateColumns: '1fr auto', alignItems: 'center' }}>
            <div>
              <div className="font-bebas text-[28px] tracking-[2px]">{exp.role}</div>
              <div className="font-serif italic text-[13px] mt-0.5" style={{ opacity: 0.7 }}>{exp.company}</div>
            </div>
            <div className="font-mono text-[9px] tracking-[2px] text-right" style={{ opacity: 0.6 }}>{exp.period}</div>
          </div>
          {/* Points */}
          <ul className="px-7 py-7 list-none">
            {exp.points.map((p, i) => (
              <li key={i} className="relative pl-7 py-2.5 font-serif italic" style={{ fontSize: '16px', color: '#4a3a48', lineHeight: 1.7, borderBottom: i < exp.points.length - 1 ? '1px solid #e0dcd8' : 'none' }}>
                <span className="absolute left-0 top-3.5 text-[9px]" style={{ color: '#ff0090' }}>▶</span>
                {p}
              </li>
            ))}
          </ul>
          {/* Tags */}
          <div className="flex flex-wrap gap-2 px-7 pb-7">
            {exp.tools.map(t => (
              <span key={t} className="font-mono text-[8px] tracking-[2px] px-3 py-1.5" style={{ background: '#1a1018', color: '#f5f0e0' }}>{t}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ── PROJECT PANEL SVGs ── */
function HospitalSVG() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="260" fill="#f5f0d8"/>
      <rect x="0" y="155" width="400" height="105" fill="#c4b0c4"/>
      <rect x="120" y="60" width="160" height="100" fill="#f8f4ec" stroke="#1a1018" strokeWidth="2.5"/>
      <rect x="160" y="30" width="80" height="30" fill="#f8f4ec" stroke="#1a1018" strokeWidth="2.5"/>
      <rect x="192" y="38" width="16" height="16" fill="#d03040" stroke="#1a1018" strokeWidth="1.5"/>
      <rect x="130" y="75" width="24" height="20" fill="#a8c8d8" stroke="#1a1018" strokeWidth="1.5"/>
      <rect x="162" y="75" width="24" height="20" fill="#a8c8d8" stroke="#1a1018" strokeWidth="1.5"/>
      <rect x="242" y="75" width="24" height="20" fill="#a8c8d8" stroke="#1a1018" strokeWidth="1.5"/>
      <rect x="188" y="122" width="24" height="38" fill="#d8c8e0" stroke="#1a1018" strokeWidth="2"/>
      <rect x="0" y="160" width="400" height="6" fill="#b0a0b8"/>
      <circle cx="100" cy="155" r="8" fill="#e8c8a8" stroke="#1a1018" strokeWidth="1.5"/>
      <circle cx="320" cy="152" r="7" fill="#e8c8a8" stroke="#1a1018" strokeWidth="1.5"/>
      <path d="M0,20 Q30,0 60,20 Q30,40 0,20 Z" fill="#ff0090" opacity=".3"/>
    </svg>
  )
}

function InteriorSVG() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="260" fill="#f2dfc8"/>
      <rect x="0" y="155" width="400" height="105" fill="#8b1a3a"/>
      <rect x="60" y="30" width="280" height="130" fill="#f8f0e8" stroke="#1a1018" strokeWidth="2.5"/>
      <rect x="60" y="160" width="280" height="10" fill="#c8b090" stroke="#1a1018" strokeWidth="2"/>
      <rect x="280" y="45" width="50" height="60" fill="#a8d0e8" stroke="#1a1018" strokeWidth="2"/>
      <line x1="305" y1="45" x2="305" y2="105" stroke="#1a1018" strokeWidth="1.5"/>
      <line x1="280" y1="75" x2="330" y2="75" stroke="#1a1018" strokeWidth="1.5"/>
      <rect x="80" y="120" width="180" height="40" rx="6" fill="#9a7a8a" stroke="#1a1018" strokeWidth="2"/>
      <rect x="80" y="100" width="180" height="20" rx="4" fill="#b09098" stroke="#1a1018" strokeWidth="2"/>
      <rect x="310" y="120" width="16" height="40" fill="#c0a878" stroke="#1a1018" strokeWidth="1.5"/>
      <ellipse cx="318" cy="115" rx="22" ry="20" fill="#6a9450" stroke="#1a1018" strokeWidth="1.5"/>
      <line x1="155" y1="30" x2="155" y2="100" stroke="#1a1018" strokeWidth="2"/>
      <path d="M135,100 L175,100 L165,80 L145,80 Z" fill="#f0d880" stroke="#1a1018" strokeWidth="1.5"/>
      <path d="M360,0 Q390,40 370,80 Q400,60 380,110" stroke="#ff0090" strokeWidth="10" strokeLinecap="round" fill="none" opacity=".5"/>
    </svg>
  )
}

/* ── PROJECTS ── */
export function Projects() {
  const { ref, visible } = useReveal()
  const svgs = [<HospitalSVG />, <InteriorSVG />]

  return (
    <section id="projects" className="section" style={{ borderBottom: '3px solid #1a1018', background: '#f5f0e0' }}>
      <div className="max-w-[1200px] mx-auto px-10 py-20">
        <SectionHeader num="04" title="PROJECTS" kr="프로젝트" />
        <motion.div
          ref={ref}
          className="grid panel-border"
          style={{ gridTemplateColumns: '1fr 1fr', gap: '0' }}
          initial={{ opacity: 0, y: 32 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {data.projects.map((p, i) => (
            <div
              key={p.num}
              className="relative overflow-hidden"
              style={{ borderRight: i === 0 ? '2px solid #1a1018' : 'none' }}
            >
              {/* Visual */}
              <div className="relative overflow-hidden" style={{ height: '260px', borderBottom: '2px solid #1a1018' }}>
                {svgs[i]}
                <div className="absolute top-4 left-4 font-bebas text-[64px] leading-none pointer-events-none" style={{ color: 'rgba(26,16,24,.08)' }}>{p.num}</div>
              </div>
              {/* Body */}
              <div className="p-8" style={{ background: '#fafaf8' }}>
                <div className="font-bebas text-[28px] tracking-[2px] text-ink mb-2.5">{p.title}</div>
                <p className="font-serif italic mb-4" style={{ fontSize: '15px', color: '#6a5a68', lineHeight: 1.7 }}>{p.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.map(s => (
                    <span key={s} className="font-mono text-[8px] tracking-[2px] px-2.5 py-1" style={{ border: '1.5px solid #ff0090', color: '#ff0090' }}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ── CERTIFICATIONS ── */
export function Certifications() {
  const { ref, visible } = useReveal()
  return (
    <section id="certs" className="section" style={{ borderBottom: '3px solid #1a1018', background: '#fafaf8' }}>
      <div className="max-w-[1200px] mx-auto px-10 py-20">
        <SectionHeader num="05" title="CERTIFICATIONS" kr="인증" />
        <motion.div
          ref={ref}
          className="grid panel-border"
          style={{ gridTemplateColumns: 'repeat(3,1fr)', gap: '0' }}
          initial={{ opacity: 0, y: 28 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {data.certs.map((c, i) => (
            <div
              key={i}
              className="cert-card relative p-8 overflow-hidden transition-colors duration-300"
              style={{ borderRight: i < 2 ? '2px solid #1a1018' : 'none', background: '#fafaf8' }}
              onMouseEnter={e => e.currentTarget.style.background = '#f5f0e0'}
              onMouseLeave={e => e.currentTarget.style.background = '#fafaf8'}
              data-hover
            >
              <div className="font-bebas text-[56px] leading-none mb-3" style={{ color: '#e0dcd8' }}>{c.year}</div>
              <div className="font-serif text-[17px] text-ink leading-snug mb-2" style={{ whiteSpace: 'pre-line' }}>{c.title}</div>
              <div className="font-mono text-[8px] tracking-[3px]" style={{ color: '#9a8aa0' }}>{c.issuer}</div>
              <div className="cert-bar" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ── EDUCATION ── */
export function Education() {
  const { ref, visible } = useReveal()
  return (
    <section id="education" className="section" style={{ borderBottom: '3px solid #1a1018', background: '#f5f0e0' }}>
      <div className="max-w-[1200px] mx-auto px-10 py-20">
        <SectionHeader num="06" title="EDUCATION" kr="교육" />
        <motion.div
          ref={ref}
          className="grid panel-border"
          style={{ gridTemplateColumns: '1fr 1fr', gap: '0' }}
          initial={{ opacity: 0, y: 28 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {data.education.map((e, i) => (
            <div
              key={i}
              className="relative p-10 overflow-hidden"
              style={{
                borderRight: i === 0 ? '2px solid #1a1018' : 'none',
                background: '#fafaf8',
              }}
            >
              {/* Top pink strip */}
              <div className="absolute top-0 left-0 right-0 h-[5px]" style={{ background: '#ff0090' }} />
              <div className="font-mono text-[13px] tracking-[3px] mt-4 mb-3" style={{ color: '#ff0090' }}>{e.degree}</div>
              <div className="font-serif italic text-[20px] text-ink leading-snug mb-4">{e.school}</div>
              <div className="font-mono text-[9px] tracking-[2px] leading-loose" style={{ color: '#9a8aa0' }}>{e.detail}</div>
              <div className="absolute bottom-4 right-6 font-bebas" style={{ fontSize: e.cgpa === 'REVA' ? '52px' : '80px', color: '#e0dcd8', lineHeight: 1 }}>{e.cgpa}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ── CONTACT ── */
export function Contact() {
  const { ref, visible } = useReveal()
  const links = [
    { label: 'EMAIL', val: data.email, href: `mailto:${data.email}` },
    { label: 'LINKEDIN', val: data.linkedin, href: `https://${data.linkedin}` },
    { label: 'GITHUB', val: data.github, href: `https://${data.github}` },
  ]
  return (
    <section id="contact" style={{ background: '#1a1018', minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
      <div className="max-w-[1100px] mx-auto px-10 py-24 w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          <p className="font-mono text-[9px] tracking-[6px] mb-6" style={{ color: '#9a8aa0' }}>✦ START THE CONVERSATION</p>
          <h2 className="font-bebas mb-14" style={{ fontSize: 'clamp(56px,10vw,120px)', letterSpacing: '4px', lineHeight: .95 }}>
            <span className="block" style={{ color: '#f5f0e0' }}>LET'S</span>
            <span className="block font-serif italic" style={{ color: 'transparent', WebkitTextStroke: '1.5px #ff0090', fontSize: 'clamp(48px,8vw,100px)' }}>Connect.</span>
          </h2>

          <div className="flex panel-border mb-10" style={{ borderColor: 'rgba(255,255,255,.15)' }}>
            {links.map((l, i) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="c-link-wrap relative flex-1 block p-5 overflow-hidden"
                style={{ borderRight: i < 2 ? '1px solid rgba(255,255,255,.15)' : 'none', textDecoration: 'none', minWidth: '140px' }}
                data-hover
              >
                <div className="c-link-bg" />
                <span className="block font-mono text-[8px] tracking-[3px] mb-1.5 c-link-text" style={{ color: '#9a8aa0' }}>{l.label}</span>
                <span className="font-mono text-[10px] tracking-wider c-link-text" style={{ color: '#f5f0e0' }}>{l.val}</span>
              </a>
            ))}
          </div>

          <p className="font-serif italic text-[18px]" style={{ color: 'rgba(255,255,255,.3)' }}>
            Available for internships &amp; collaborations
          </p>
        </motion.div>
      </div>
    </section>
  )
}

/* ── FOOTER ── */
export function Footer() {
  return (
    <footer className="flex justify-between items-center px-10 py-6" style={{ background: '#1a1018', borderTop: '1px solid rgba(255,255,255,.1)' }}>
      <p className="font-mono text-[8px] tracking-[2px]" style={{ color: 'rgba(255,255,255,.2)' }}>
        © 2025 <span style={{ color: '#ff0090' }}>SUHASINI BHOSALE</span>
      </p>
      <p className="font-mono text-[8px] tracking-[2px]" style={{ color: 'rgba(255,255,255,.2)' }}>
        만들어진 꿈 · BUILT WITH VISION
      </p>
    </footer>
  )
}

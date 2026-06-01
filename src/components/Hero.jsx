import { motion } from 'framer-motion'
import { ThornHero } from './ThornSVG'

function HeroPanels() {
  const panels = [
    {
      style: { gridRow: '1/2', gridColumn: '1/2', background: 'linear-gradient(180deg,#f5f0d8 58%,#c4b0c0 58%)' },
      caption: 'BEGINNING',
      svg: (
        <svg viewBox="0 0 300 260" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
          <rect x="0" y="0" width="300" height="260" fill="transparent"/>
          <rect x="146" y="175" width="8" height="85" fill="#e0d8c8" stroke="#1a1018" strokeWidth="1.5"/>
          <g transform="translate(150,110) rotate(-4)">
            <rect x="-52" y="-52" width="104" height="104" rx="10" fill="#e8e4d0" stroke="#1a1018" strokeWidth="2.5"/>
            <rect x="-44" y="-44" width="88" height="88" rx="8" fill="#7aaccc" stroke="#1a1018" strokeWidth="2"/>
            <text x="0" y="22" textAnchor="middle" fontFamily="Georgia,serif" fontSize="68" fill="#f5f0d8" stroke="#1a1018" strokeWidth="1.5" paintOrder="stroke">?</text>
          </g>
          <text x="150" y="250" textAnchor="middle" fontFamily="'Space Mono',monospace" fontSize="7" fill="rgba(26,16,24,.25)" letterSpacing="3">CHAPTER 01</text>
        </svg>
      ),
    },
    {
      style: { gridRow: '1/2', gridColumn: '2/3', background: 'linear-gradient(180deg,#e8e0d0 60%,#b0a0b8 60%)' },
      caption: 'FOCUS',
      svg: (
        <svg viewBox="0 0 100 260" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
          <rect x="30" y="20" width="40" height="160" rx="20" fill="#e0d8cc" stroke="#1a1018" strokeWidth="2"/>
          <rect x="34" y="24" width="32" height="152" rx="16" fill="#f0e8e0"/>
          <text x="50" y="250" textAnchor="middle" fontFamily="'Space Mono',monospace" fontSize="7" fill="rgba(26,16,24,.25)" letterSpacing="2">CSE</text>
        </svg>
      ),
    },
    {
      style: { gridRow: '2/3', gridColumn: '1/2', background: 'linear-gradient(180deg,#f2dfc8 58%,#7a1030 58%)' },
      caption: 'THE JOURNEY',
      svg: (
        <svg viewBox="0 0 300 240" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
          <ellipse cx="60" cy="148" rx="80" ry="30" fill="#c09090" opacity=".4"/>
          <rect x="10" y="115" width="22" height="28" fill="#f5f0d8" stroke="#1a1018" strokeWidth="1.5"/>
          <polygon points="10,115 21,102 32,115" fill="#d4b060" stroke="#1a1018" strokeWidth="1.5"/>
          <rect x="40" y="120" width="26" height="24" fill="#f5f0d8" stroke="#1a1018" strokeWidth="1.5"/>
          <polygon points="40,120 53,108 66,120" fill="#d04040" stroke="#1a1018" strokeWidth="1.5"/>
          <path d="M20,125 Q50,85 130,82 Q200,79 240,94 Q258,102 260,118 Q262,130 252,133 L22,136 Z" fill="#2a2040" stroke="#1a1018" strokeWidth="3"/>
          <path d="M22,136 L252,133 L252,146 Q140,152 22,146 Z" fill="#e8e4e0" stroke="#1a1018" strokeWidth="2"/>
          <line x1="90" y1="98" x2="150" y2="89" stroke="#f0ece8" strokeWidth="2"/>
          <line x1="105" y1="108" x2="165" y2="99" stroke="#f0ece8" strokeWidth="2"/>
          <circle cx="90" cy="98" r="3.5" fill="#e0dcd8" stroke="#1a1018" strokeWidth="1.5"/>
          <circle cx="105" cy="108" r="3.5" fill="#e0dcd8" stroke="#1a1018" strokeWidth="1.5"/>
          <rect x="80" y="0" width="60" height="82" fill="#607090" stroke="#1a1018" strokeWidth="2"/>
          <rect x="80" y="70" width="60" height="12" fill="#506080" stroke="#1a1018" strokeWidth="1.5"/>
        </svg>
      ),
    },
    {
      style: { gridRow: '2/3', gridColumn: '2/3', background: 'linear-gradient(180deg,#f0e8d8 55%,#a03050 55%)' },
      caption: 'DESTINATION',
      svg: (
        <svg viewBox="0 0 120 240" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
          <rect x="30" y="80" width="10" height="68" fill="#8ab0cc" stroke="#1a1018" strokeWidth="1"/>
          <rect x="44" y="68" width="14" height="80" fill="#7aa0bc" stroke="#1a1018" strokeWidth="1"/>
          <rect x="62" y="84" width="18" height="64" fill="#9ac0d4" stroke="#1a1018" strokeWidth="1"/>
          <rect x="84" y="72" width="12" height="76" fill="#8ab0c8" stroke="#1a1018" strokeWidth="1"/>
          <path d="M4,108 Q20,88 60,86 Q90,86 105,96 Q112,102 110,110 Q108,116 104,114 L6,114 Z" fill="#1a1018" stroke="#1a1018" strokeWidth="2"/>
          <path d="M6,114 L104,114 L104,122 Q60,126 6,122 Z" fill="#0d0d0d"/>
          <path d="M40,92 Q65,84 88,92" stroke="#333" strokeWidth="3.5" fill="none"/>
          <rect x="52" y="86" width="18" height="9" rx="2" fill="#222" stroke="#333" strokeWidth="1"/>
          <rect x="44" y="0" width="32" height="86" fill="#e8c8a8" stroke="#1a1018" strokeWidth="1.5"/>
        </svg>
      ),
    },
  ]

  return (
    <div className="h-full grid gap-0" style={{ gridTemplateColumns: '3fr 1fr', gridTemplateRows: '1fr 1fr', background: '#1a1018', gap: '2px' }}>
      {panels.map((p, i) => (
        <div key={i} className="relative overflow-hidden border border-ink flex items-end" style={p.style}>
          {p.svg}
          <div className="absolute bottom-0 left-0 right-0 text-center py-1 font-mono text-[7px] tracking-[2px] text-cream" style={{ background: '#1a1018' }}>
            {p.caption}
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Hero() {
  const scroll = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="mt-14 grid" style={{ minHeight: 'calc(100vh - 56px)', gridTemplateColumns: '1fr 1fr', borderBottom: '3px solid #1a1018' }}>
      {/* Left */}
      <div className="relative flex flex-col justify-end overflow-hidden" style={{ borderRight: '3px solid #1a1018', background: '#fafaf8', padding: '60px 48px' }}>
        <ThornHero className="absolute top-[-20px] left-[-30px] w-[180px] pointer-events-none z-0" style={{ opacity: 0.5 }} />

        <motion.p
          className="font-mono text-[9px] tracking-[5px] mb-5 relative z-[3]"
          style={{ color: '#9a8aa0' }}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}
        >
          ✦ FULL STACK WEB DEVELOPER
        </motion.p>

        <motion.h1
          className="font-bebas relative z-[3] mb-2 leading-[.95]"
          style={{ fontSize: 'clamp(52px,8vw,96px)', letterSpacing: '2px', color: '#1a1018' }}
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7 }}
        >
          SUHASINI
          <span className="block font-serif italic" style={{ color: 'transparent', WebkitTextStroke: '2.5px #8b1a3a' }}>
            BHOSALE
          </span>
        </motion.h1>

        <motion.p
          className="font-serif italic relative z-[3] mb-8"
          style={{ fontSize: 'clamp(16px,2vw,22px)', color: '#9a8aa0' }}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.6 }}
        >
          Building tomorrow's web, one line at a time.
        </motion.p>

        <motion.div
          className="flex gap-3 flex-wrap relative z-[3]"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.6 }}
        >
          <button
            className="btn-shadow font-mono text-[9px] tracking-[3px] px-8 py-3 border-none"
            style={{ background: '#1a1018', color: '#f5f0e0' }}
            onClick={() => scroll('projects')}
            data-hover
          >
            VIEW PROJECTS
          </button>
          <button
            className="font-mono text-[9px] tracking-[3px] px-8 py-3"
            style={{ background: 'transparent', color: '#1a1018', border: '2px solid #1a1018', transition: 'all .25s' }}
            onClick={() => scroll('contact')}
            onMouseEnter={e => { e.target.style.background='#1a1018'; e.target.style.color='#f5f0e0' }}
            onMouseLeave={e => { e.target.style.background='transparent'; e.target.style.color='#1a1018' }}
            data-hover
          >
            CONNECT
          </button>
        </motion.div>
      </div>

      {/* Right: webtoon panels */}
      <div className="relative" style={{ minHeight: '400px' }}>
        <HeroPanels />
      </div>
    </section>
  )
}

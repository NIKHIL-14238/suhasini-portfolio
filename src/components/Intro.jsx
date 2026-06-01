import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

function RecorderPanels() {
  return (
    <div className="w-full h-full grid gap-[2px] bg-ink" style={{ gridTemplateColumns: '3fr 1fr', gridTemplateRows: '1fr 1fr' }}>
      {/* Panel A: Question mark sign */}
      <div className="relative overflow-hidden" style={{ gridRow: '1/3', background: 'linear-gradient(180deg,#f5f0d8 55%,#c4b0c8 55%)' }}>
        <svg viewBox="0 0 300 300" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
          <rect x="0" y="0" width="300" height="300" fill="transparent"/>
          <rect x="143" y="210" width="14" height="90" fill="#e0d8c8" stroke="#1a1018" strokeWidth="2"/>
          <g transform="translate(150,130) rotate(-3)">
            <rect x="-68" y="-68" width="136" height="136" rx="12" fill="#e8e4d0" stroke="#1a1018" strokeWidth="3"/>
            <rect x="-58" y="-58" width="116" height="116" rx="10" fill="#7aaccc" stroke="#1a1018" strokeWidth="2.5"/>
            <text x="0" y="30" textAnchor="middle" fontFamily="Georgia,serif" fontSize="90" fill="#f5f0d8" stroke="#1a1018" strokeWidth="2" paintOrder="stroke" fontStyle="italic">?</text>
          </g>
          <text x="150" y="285" textAnchor="middle" fontFamily="'Space Mono',monospace" fontSize="8" fill="rgba(26,16,24,.3)" letterSpacing="3">WHO AM I?</text>
        </svg>
      </div>
      {/* Panel B: Sneaker */}
      <div className="relative overflow-hidden" style={{ background: 'linear-gradient(180deg,#f2dfc8 60%,#7a1030 60%)' }}>
        <svg viewBox="0 0 180 160" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
          <rect x="0" y="0" width="180" height="100" fill="#f2dfc8"/>
          <rect x="0" y="100" width="180" height="60" fill="#7a1030"/>
          <path d="M20,85 Q30,50 70,48 Q110,46 130,55 Q145,60 150,72 Q155,82 148,86 L20,88 Z" fill="#2a2040" stroke="#1a1018" strokeWidth="2.5"/>
          <path d="M20,88 L148,86 L148,94 Q80,98 20,94 Z" fill="#e8e4e0" stroke="#1a1018" strokeWidth="2"/>
          <line x1="60" y1="62" x2="100" y2="56" stroke="#f5f0e0" strokeWidth="1.5"/>
          <line x1="70" y1="70" x2="110" y2="63" stroke="#f5f0e0" strokeWidth="1.5"/>
          <circle cx="62" cy="62" r="2.5" fill="#f5f0e0" stroke="#1a1018" strokeWidth="1"/>
          <circle cx="74" cy="70" r="2.5" fill="#f5f0e0" stroke="#1a1018" strokeWidth="1"/>
          <rect x="8" y="60" width="18" height="20" fill="#f5f0d8" stroke="#1a1018" strokeWidth="1.5"/>
          <polygon points="8,60 17,50 26,60" fill="#e8c060" stroke="#1a1018" strokeWidth="1.5"/>
        </svg>
      </div>
      {/* Panel C: Loafer */}
      <div className="relative overflow-hidden" style={{ background: 'linear-gradient(180deg,#f0e8d0 55%,#901840 55%)' }}>
        <svg viewBox="0 0 180 160" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
          <rect x="0" y="0" width="180" height="100" fill="#f0e8d0"/>
          <rect x="0" y="100" width="180" height="60" fill="#901840"/>
          <rect x="60" y="68" width="12" height="32" fill="#8ab0cc" stroke="#1a1018" strokeWidth="1"/>
          <rect x="74" y="56" width="16" height="44" fill="#7aa0bc" stroke="#1a1018" strokeWidth="1"/>
          <rect x="92" y="72" width="20" height="28" fill="#9ac0d4" stroke="#1a1018" strokeWidth="1"/>
          <path d="M18,80 Q35,60 80,62 Q120,62 140,72 Q148,78 145,85 Q142,90 135,88 L20,88 Z" fill="#1a1018" stroke="#1a1018" strokeWidth="2"/>
          <path d="M20,88 L135,88 L135,96 Q80,100 20,96 Z" fill="#1a1018"/>
          <path d="M60,68 Q90,60 120,68" stroke="#333" strokeWidth="3" fill="none"/>
          <rect x="80" y="62" width="20" height="10" rx="2" fill="#2a2a2a" stroke="#444" strokeWidth="1"/>
        </svg>
      </div>
    </div>
  )
}

export default function Intro({ onDone }) {
  const [ts, setTs] = useState('00:00:00')
  const frames = useRef(0)

  useEffect(() => {
    const id = setInterval(() => {
      frames.current++
      const f = frames.current
      const s = Math.floor(f / 30), m = Math.floor(s / 60), ss = s % 60
      setTs(`${String(m).padStart(2,'0')}:${String(ss).padStart(2,'0')}:${String(f % 30).padStart(2,'0')}`)
    }, 33)
    const t = setTimeout(() => { clearInterval(id); onDone() }, 4200)
    return () => { clearInterval(id); clearTimeout(t) }
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[2000] flex items-center justify-center"
      style={{ background: '#f5f0e0' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {/* Recorder shell */}
      <div
        className="relative overflow-hidden rounded-sm panel-border panel-shadow"
        style={{
          width: 'min(700px,92vw)',
          aspectRatio: '16/10',
          background: '#f2dfc8',
        }}
      >
        {/* Screen */}
        <div className="scanlines absolute overflow-hidden" style={{ inset: '20px 20px 40px 20px', border: '2px solid #1a1018' }}>
          {/* HUD */}
          <div className="absolute top-[10px] left-[10px] z-20 flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full animate-blink border border-ink" style={{ background: '#8b1a3a' }} />
            <span className="font-mono text-[9px] tracking-[3px] text-wine">REC</span>
          </div>
          <div className="absolute top-[10px] right-[10px] z-20 font-mono text-[8px] tracking-wider" style={{ color: '#9a8aa0' }}>▓▓▓▓░ 80%</div>
          <div className="absolute bottom-[10px] left-[10px] z-20 font-mono text-[8px] tracking-wider" style={{ color: '#9a8aa0' }}>{ts}</div>
          <RecorderPanels />
        </div>
        {/* Bottom controls */}
        <div className="absolute bottom-0 left-0 right-0 h-[38px] flex items-center gap-4 px-4" style={{ background: '#c4b0c8', borderTop: '2px solid #1a1018' }}>
          <div className="w-[22px] h-[22px] rounded-full border-2 border-ink" style={{ background: '#8b1a3a' }} />
          <div className="w-[22px] h-[22px] rounded-full border-2 border-ink" style={{ background: '#9a8aa0' }} />
          <div className="w-[14px] h-[14px] rounded-full" style={{ background: '#1a1018' }} />
          <div className="w-[14px] h-[14px] rounded-full" style={{ background: '#1a1018' }} />
          <span className="ml-auto font-mono text-[9px] tracking-[3px] text-ink">SUHASINI BHOSALE — PORTFOLIO</span>
        </div>
      </div>
    </motion.div>
  )
}

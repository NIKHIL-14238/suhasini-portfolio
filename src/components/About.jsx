import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import SectionHeader from './SectionHeader'
import { ThornLeft } from './ThornSVG'
import { data } from '../data/portfolio'

function PhotoFrame() {
  const [photo, setPhoto] = useState(null)
  const inputRef = useRef(null)

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => setPhoto(ev.target.result)
    reader.readAsDataURL(file)
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center p-10">
      {/* Left thorn */}
      <ThornLeft
        className="absolute left-[-10px] top-0 w-[90px] pointer-events-none z-[2]"
        draw={true}
        opacity={0.9}
      />

      {/* The frame */}
      <div
        className="relative overflow-hidden panel-border panel-shadow"
        style={{ width: 'min(300px,85%)', aspectRatio: '3/4', background: '#f5f0e0' }}
      >
        {photo ? (
          <img src={photo} alt="Suhasini Bhosale" className="w-full h-full object-cover object-top" />
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center gap-4 cursor-pointer"
            onClick={() => inputRef.current?.click()}
            data-hover
          >
            <svg viewBox="0 0 200 240" width="120" style={{ opacity: 0.2 }}>
              <ellipse cx="100" cy="75" rx="45" ry="52" fill="#1a1018"/>
              <path d="M30,180 Q30,130 100,130 Q170,130 170,180 L170,240 L30,240 Z" fill="#1a1018"/>
            </svg>
            <div className="text-center">
              <div className="text-3xl mb-2">📷</div>
              <p className="font-mono text-[9px] tracking-[3px]" style={{ color: '#9a8aa0' }}>CLICK TO UPLOAD</p>
              <p className="font-mono text-[8px] tracking-[2px] mt-1" style={{ color: '#c4b0c8' }}>YOUR PHOTO</p>
            </div>
            <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
          </div>
        )}

        {/* Corner marks */}
        <div className="photo-corner tl" />
        <div className="photo-corner tr" />
        <div className="photo-corner bl" />
        <div className="photo-corner br" />

        {/* Caption */}
        <div
          className="absolute bottom-0 left-0 right-0 text-center font-mono text-[7px] tracking-[3px] py-1.5 z-[5]"
          style={{ background: '#1a1018', color: '#f5f0e0' }}
        >
          SUHASINI BHOSALE · 수하시니
        </div>

        {/* If photo uploaded, allow re-click */}
        {photo && (
          <button
            className="absolute top-2 right-2 z-[6] w-7 h-7 flex items-center justify-center text-xs"
            style={{ background: '#ff0090', color: '#fff', border: '1.5px solid #1a1018' }}
            onClick={() => inputRef.current?.click()}
            data-hover
          >
            ✎
            <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
          </button>
        )}
      </div>

      {/* Small thorn bottom-right */}
      <svg className="absolute right-[-10px] bottom-5 w-[70px] pointer-events-none z-[2]" viewBox="0 0 100 200" fill="none">
        <path d="M10 10 Q60 70 30 130 Q80 110 50 190" stroke="#ff0090" strokeWidth="12" strokeLinecap="round" opacity=".5"/>
        <line x1="32" y1="125" x2="70" y2="108" stroke="#ff0090" strokeWidth="7" strokeLinecap="round" opacity=".5"/>
      </svg>
    </div>
  )
}

export default function About() {
  const { ref: textRef, visible: textVis } = useReveal()

  return (
    <section id="about" className="section" style={{ borderBottom: '3px solid #1a1018', background: '#fafaf8' }}>
      <div className="max-w-[1200px] mx-auto px-10 py-20">
        <SectionHeader num="01" title="ABOUT" kr="소개" />

        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
          {/* Visual col */}
          <div className="relative overflow-hidden" style={{ borderRight: '3px solid #1a1018', minHeight: '520px', background: '#fafaf8' }}>
            <PhotoFrame />
          </div>

          {/* Text col */}
          <motion.div
            ref={textRef}
            className="flex flex-col justify-center p-12"
            initial={{ opacity: 0, x: 40 }}
            animate={textVis ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="font-kr text-[11px] tracking-[3px] mb-4" style={{ color: '#9a8aa0' }}>개발자 · 창조자</p>
            <h2 className="font-bebas mb-6" style={{ fontSize: 'clamp(36px,5vw,56px)', letterSpacing: '2px', lineHeight: 1.05 }}>
              A Developer<br />Built on <span style={{ color: '#ff0090' }}>Curiosity</span>
            </h2>
            {data.summary.split('. ').filter(Boolean).map((s, i) => (
              <p key={i} className="font-serif italic mb-5" style={{ fontSize: '17px', color: '#4a3a48', lineHeight: 1.85 }}>
                {s}.
              </p>
            ))}

            {/* Stats */}
            <div className="grid grid-cols-2 mt-8 panel-border">
              {data.stats.map((s, i) => (
                <div
                  key={i}
                  className="p-5"
                  style={{
                    borderRight: i % 2 === 0 ? '2px solid #1a1018' : 'none',
                    borderBottom: i < 2 ? '2px solid #1a1018' : 'none',
                  }}
                >
                  <div className="font-bebas text-[44px] leading-none" style={{ color: '#ff0090' }}>{s.n}</div>
                  <div className="font-mono text-[8px] tracking-[3px] mt-1" style={{ color: '#9a8aa0' }}>{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

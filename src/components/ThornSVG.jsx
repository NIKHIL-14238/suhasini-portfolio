export function ThornLeft({ className = '', draw = false, opacity = 1 }) {
  return (
    <svg className={className} viewBox="0 0 120 340" fill="none" style={{ opacity }}>
      <path
        className={`thorn-path ${draw ? 'draw' : ''}`}
        d="M100 10 Q50 70 80 130 Q30 110 60 190 Q10 170 40 250 Q0 240 20 310"
        stroke="#ff0090" strokeWidth="18" strokeLinecap="round"
      />
      <path
        className={`thorn-path-short ${draw ? 'draw' : ''}`}
        d="M88 5 Q115 50 72 70 Q108 105 60 130"
        stroke="#ff0090" strokeWidth="10" strokeLinecap="round"
      />
      <line x1="76" y1="65" x2="38" y2="44" stroke="#ff0090" strokeWidth="9" strokeLinecap="round" />
      <line x1="58" y1="125" x2="22" y2="108" stroke="#ff0090" strokeWidth="7" strokeLinecap="round" />
      <line x1="38" y1="188" x2="6" y2="174" stroke="#ff0090" strokeWidth="6" strokeLinecap="round" />
      <line x1="22" y1="248" x2="-4" y2="236" stroke="#ff0090" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

export function ThornHero({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 200 280" fill="none">
      <path
        d="M160 10 Q90 70 130 140 Q60 120 100 200 Q40 180 80 250"
        stroke="#ff0090" strokeWidth="20" strokeLinecap="round" fill="none"
      />
      <path
        d="M148 5 Q185 55 130 75 Q172 112 118 138"
        stroke="#ff0090" strokeWidth="11" strokeLinecap="round" fill="none"
      />
      <line x1="128" y1="70" x2="84" y2="50" stroke="#ff0090" strokeWidth="10" strokeLinecap="round" />
      <line x1="108" y1="132" x2="68" y2="116" stroke="#ff0090" strokeWidth="8" strokeLinecap="round" />
      <line x1="86" y1="192" x2="52" y2="180" stroke="#ff0090" strokeWidth="7" strokeLinecap="round" />
    </svg>
  )
}

export function ThornReveal({ side = 'left', draw = false }) {
  const style = {
    position: 'absolute',
    top: '50%',
    transform: side === 'right' ? 'translateY(-50%) scaleX(-1)' : 'translateY(-50%)',
    [side]: '-60px',
    width: '200px',
    opacity: draw ? 1 : 0,
    transition: 'opacity .5s ease .8s',
  }
  return (
    <svg style={style} viewBox="0 0 200 500" fill="none">
      <path
        className={`thorn-path ${draw ? 'draw' : ''}`}
        d="M160 40 Q80 100 140 160 Q60 140 100 220 Q40 200 80 280 Q20 260 60 340 Q10 320 50 400 Q0 390 30 460"
        stroke="#ff0090" strokeWidth="18" strokeLinecap="round"
      />
      <path
        className={`thorn-path-short ${draw ? 'draw' : ''}`}
        d="M140 20 Q180 80 120 100 Q170 130 110 160 Q155 200 95 220"
        stroke="#ff0090" strokeWidth="10" strokeLinecap="round"
      />
      <line x1="130" y1="95" x2="90" y2="70" stroke="#ff0090" strokeWidth="8" strokeLinecap="round" />
      <line x1="105" y1="155" x2="65" y2="130" stroke="#ff0090" strokeWidth="6" strokeLinecap="round" />
      <line x1="85" y1="215" x2="50" y2="200" stroke="#ff0090" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

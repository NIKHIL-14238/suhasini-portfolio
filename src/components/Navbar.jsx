import { motion } from 'framer-motion'

const links = ['ABOUT', 'SKILLS', 'EXPERIENCE', 'PROJECTS', 'CONTACT']

export default function Navbar() {
  const scroll = (id) => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-[500] flex items-center justify-between"
      style={{ background: '#fafaf8', borderBottom: '3px solid #1a1018', height: '56px', padding: '0 40px' }}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="font-bebas text-[20px] tracking-[3px] text-ink">
        SB<span style={{ color: '#ff0090' }}>.</span>
      </div>
      <ul className="flex list-none">
        {links.map((l) => (
          <li key={l}>
            <button
              className="nav-link"
              onClick={() => scroll(l)}
              data-hover
            >
              {l}
            </button>
          </li>
        ))}
      </ul>
    </motion.nav>
  )
}

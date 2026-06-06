import { useState, useEffect } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import StoaLogo from './StoaLogo'

const links = [
  { label: 'About', href: '#problem' },
  { label: 'How it Works', href: '#solution' },
  { label: 'Vision', href: '#vision' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 30))

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/70 backdrop-blur-xl border-b border-white/[0.05]' : ''}`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-[1200px] mx-auto px-6 h-[60px] flex items-center justify-between">
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
            <StoaLogo className="text-2xl text-white" />
          </a>

          <div className="hidden md:flex items-center gap-7">
            {links.map(({ label, href }) => (
              <a key={href} href={href} onClick={(e) => go(e, href)} className="text-[14px] text-zinc-400 hover:text-white transition-colors">{label}</a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a href="#contact" onClick={(e) => go(e, '#contact')} className="text-[14px] font-medium text-white hover:text-brand transition-colors">Log In</a>
            <a href="#contact" onClick={(e) => go(e, '#contact')} className="text-[14px] font-semibold bg-brand hover:bg-brand-hover text-white px-5 py-2 rounded-full transition-colors">Sign Up</a>
          </div>

          <button type="button" className="md:hidden text-zinc-400 hover:text-white" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </motion.nav>

      {mobileOpen && (
        <motion.div className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center gap-5 md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {[...links, { label: 'Sign Up', href: '#contact' }].map(({ label, href }) => (
            <a key={href} href={href} onClick={(e) => go(e, href)} className="text-2xl font-semibold text-white">{label}</a>
          ))}
        </motion.div>
      )}
    </>
  )
}

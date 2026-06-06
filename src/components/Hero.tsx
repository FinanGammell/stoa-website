import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 50])

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden" aria-label="Hero">
      {/* Jersey background — centered and contained */}
      <motion.div className="absolute inset-0 flex items-center justify-center" style={{ scale: imgScale }}>
        <img
          src="/stoa_jersey.jpeg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center scale-90 opacity-80"
        />
      </motion.div>

      {/* Overlays for readability — layered for depth */}
      <div className="absolute inset-0 bg-black/65" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,_rgba(139,92,246,0.1)_0%,_transparent_60%)]" />

      {/* Content */}
      <motion.div className="relative z-10 max-w-4xl mx-auto px-6" style={{ y: contentY }}>
        <motion.p
          className="text-brand-light text-sm font-semibold tracking-wide uppercase mb-5"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
        >
          Investing for fans
        </motion.p>

        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.04em] leading-[0.95] mb-6 text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.5)]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
        >
          Own the team.
          <br />
          Not just the jersey.
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-zinc-300 max-w-xl mx-auto mb-10 leading-relaxed drop-shadow-[0_1px_8px_rgba(0,0,0,0.4)]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease }}
        >
          Buy and sell real equity in your favorite college and pro teams. Tradeable like stocks. Powered by fans.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-3 justify-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease }}
        >
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="bg-brand hover:bg-brand-hover text-white font-semibold text-base px-8 py-3.5 rounded-full transition-colors shadow-lg shadow-brand/25"
          >
            Get Early Access
          </a>
          <a
            href="#problem"
            onClick={(e) => { e.preventDefault(); document.querySelector('#problem')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="bg-white/10 hover:bg-white/15 text-white font-medium text-base px-8 py-3.5 rounded-full border border-white/15 transition-colors backdrop-blur-sm"
          >
            Learn More
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}

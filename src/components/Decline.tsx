import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Decline() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })

  return (
    <section ref={ref} className="py-24 md:py-36 text-center" aria-label="The Decline">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
          <p className="text-brand text-sm font-semibold tracking-wide uppercase mb-6">Fan engagement is collapsing</p>
        </motion.div>
        <motion.p
          className="text-7xl md:text-[9rem] lg:text-[12rem] font-black tracking-[-0.05em] leading-none mb-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          7.8<span className="text-brand">M</span>
        </motion.p>
        <motion.p
          className="text-xl md:text-2xl text-zinc-400 mb-2"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          fewer fans in seats over the past decade
        </motion.p>
        <motion.p
          className="text-sm text-zinc-600"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          College football attendance has fallen year after year. Fans feel disconnected from programs they once loved.
        </motion.p>
      </div>
    </section>
  )
}

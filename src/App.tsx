import { useEffect } from 'react'
import Lenis from 'lenis'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Problem from './components/Problem'
import WhyPEFails from './components/WhyPEFails'
import Decline from './components/Decline'
import Solution from './components/Solution'
import Flywheel from './components/Flywheel'
import Vision from './components/Vision'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.2, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
    function raf(time: number) { lenis.raf(time); requestAnimationFrame(raf) }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <WhyPEFails />
        <Decline />
        <Solution />
        <Flywheel />
        <Vision />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

import { useState } from 'react'
import type { FormEvent } from 'react'
import ScrollReveal from './ScrollReveal'

const input = "w-full bg-black border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-brand/40 focus:ring-1 focus:ring-brand/20 transition-colors"
const btn = "w-full bg-brand hover:bg-brand-hover text-white font-semibold text-[15px] py-3 rounded-full transition-colors"

function SchoolForm() {
  const [done, setDone] = useState(false)
  const [f, setF] = useState({ name: '', school: '', role: '', email: '', message: '' })
  if (done) return <div className="text-center py-8"><p className="text-lg font-semibold">We'll be in touch.</p><p className="text-sm text-zinc-500 mt-1">Expect to hear within 24 hours.</p></div>
  const submit = (e: FormEvent) => { e.preventDefault(); console.log('School:', f); setDone(true) }
  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <input type="text" required placeholder="Name" value={f.name} onChange={e => setF({...f, name: e.target.value})} className={input} aria-label="Name" />
        <input type="text" required placeholder="School" value={f.school} onChange={e => setF({...f, school: e.target.value})} className={input} aria-label="School" />
      </div>
      <input type="text" required placeholder="Your role" value={f.role} onChange={e => setF({...f, role: e.target.value})} className={input} aria-label="Role" />
      <input type="email" required placeholder="Email" value={f.email} onChange={e => setF({...f, email: e.target.value})} className={input} aria-label="Email" />
      <textarea rows={3} placeholder="Tell us about your program" value={f.message} onChange={e => setF({...f, message: e.target.value})} className={`${input} resize-none`} aria-label="Message" />
      <button type="submit" className={btn}>Book a Call</button>
    </form>
  )
}

function FanForm() {
  const [done, setDone] = useState(false)
  const [email, setEmail] = useState('')
  if (done) return <div className="text-center py-8"><p className="text-lg font-semibold">You're on the list.</p><p className="text-sm text-zinc-500 mt-1">We'll email you when your team goes live.</p></div>
  return (
    <form onSubmit={(e) => { e.preventDefault(); console.log('Fan:', email); setDone(true) }} className="space-y-3">
      <input type="email" required placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} className={input} aria-label="Email" />
      <button type="submit" className={btn}>Join the Waitlist</button>
      <p className="text-[11px] text-zinc-600 text-center pt-1">No spam. We'll notify you once when your team goes live.</p>
    </form>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-36" aria-label="Contact">
      <div className="max-w-[900px] mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-black tracking-[-0.035em] leading-[1.05] mb-4">Get started</h2>
            <p className="text-zinc-400 text-base max-w-md mx-auto">Whether you're a school or a fan, we want to hear from you.</p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-5">
          <ScrollReveal delay={0.06}>
            <div className="bg-surface-raised border border-surface-border rounded-2xl p-7 h-full">
              <p className="text-xs font-semibold text-brand uppercase tracking-wider mb-1">For Schools</p>
              <h3 className="text-xl font-bold text-white mb-1">Book a call</h3>
              <p className="text-sm text-zinc-500 mb-5">Learn how Stoa can fund your program.</p>
              <SchoolForm />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.12}>
            <div className="bg-surface-raised border border-surface-border rounded-2xl p-7 h-full flex flex-col">
              <p className="text-xs font-semibold text-brand uppercase tracking-wider mb-1">For Fans</p>
              <h3 className="text-xl font-bold text-white mb-1">Join the waitlist</h3>
              <p className="text-sm text-zinc-500 mb-5">Be first when your team goes live.</p>
              <div className="flex-1 flex flex-col justify-center"><FanForm /></div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

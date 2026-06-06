import ScrollReveal from './ScrollReveal'

const features = [
  { title: 'Buy equity', desc: 'Purchase real equity stakes in your favorite college and pro teams.', icon: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="1.5"><path d="M12 2v20M2 12h20" strokeLinecap="round"/></svg>
  )},
  { title: 'Trade freely', desc: 'Sell your shares on a secondary market — liquid, transparent, instant.', icon: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="1.5"><path d="M3 17l6-6 4 4 8-8" strokeLinecap="round" strokeLinejoin="round"/><path d="M17 7h4v4" strokeLinecap="round" strokeLinejoin="round"/></svg>
  )},
  { title: 'Support your team', desc: 'Your investment goes directly to the program — not to a PE middleman.', icon: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z" strokeLinecap="round" strokeLinejoin="round"/></svg>
  )},
]

const advantages = [
  { label: 'Ultra-low cost of capital', detail: 'Fan dollars at fair terms — not PE extraction.' },
  { label: 'Zero governance overreach', detail: 'Stoa retains no equity. Schools keep 100% control.' },
  { label: 'No political risk', detail: 'Fan ownership is popular across the aisle. PE is under fire.' },
]

export default function Solution() {
  return (
    <section id="solution" className="py-24 md:py-36 bg-surface" aria-label="The Solution">
      <div className="max-w-[1000px] mx-auto px-6">
        <ScrollReveal>
          <p className="text-brand text-sm font-semibold tracking-wide uppercase mb-4">How it works</p>
          <h2 className="text-4xl md:text-6xl font-black tracking-[-0.035em] leading-[1.05] mb-6 max-w-3xl">
            Fan-powered capital for college sports.
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl leading-relaxed mb-14">
            Stoa lets fans invest in real equity — tradeable on a secondary market like stocks. Schools get the capital they need without giving up control.
          </p>
        </ScrollReveal>

        {/* Feature cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-20">
          {features.map((f, i) => (
            <ScrollReveal key={f.title} delay={i * 0.08}>
              <div className="bg-surface-raised border border-surface-border rounded-2xl p-6 h-full">
                <div className="w-12 h-12 rounded-xl bg-brand-muted flex items-center justify-center mb-4">
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{f.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Advantages for schools */}
        <ScrollReveal>
          <h3 className="text-2xl md:text-3xl font-black tracking-tight mb-8">Why schools choose Stoa</h3>
        </ScrollReveal>
        <div className="grid md:grid-cols-3 gap-4">
          {advantages.map((a, i) => (
            <ScrollReveal key={a.label} delay={i * 0.08}>
              <div className="border-l-2 border-brand/30 pl-5 py-1">
                <p className="text-[15px] font-semibold text-white mb-1">{a.label}</p>
                <p className="text-sm text-zinc-500">{a.detail}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

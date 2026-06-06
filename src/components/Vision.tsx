import ScrollReveal from './ScrollReveal'

export default function Vision() {
  return (
    <section id="vision" className="py-24 md:py-36 bg-surface" aria-label="The Vision">
      <div className="max-w-[1000px] mx-auto px-6">
        <div className="grid md:grid-cols-[1fr_0.8fr] gap-12 md:gap-16 items-center mb-16">
          <ScrollReveal>
            <div>
              <p className="text-brand text-sm font-semibold tracking-wide uppercase mb-4">The Vision</p>
              <h2 className="text-4xl md:text-6xl font-black tracking-[-0.035em] leading-[1.05] mb-6">
                The Green Bay Packers model — for every team.
              </h2>
              <p className="text-lg text-zinc-400 leading-relaxed">
                Green Bay proved that fan ownership creates the most passionate, enduring sports culture on earth. Stoa makes it liquid, accessible, and available to every program.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="relative">
              <img
                src="/helmet.png"
                alt="Stoa football helmet"
                className="w-full max-w-sm mx-auto drop-shadow-[0_20px_60px_rgba(139,92,246,0.15)]"
              />
              <div className="absolute -inset-8 bg-brand/[0.04] blur-3xl rounded-full -z-10" />
            </div>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-4 text-left">
          {[
            { title: 'Liquid ownership', desc: 'Unlike the Packers, Stoa shares are fully tradeable on a secondary market.' },
            { title: 'Accessible to all', desc: 'You don\'t need $250K to invest. Start with what makes sense for you.' },
            { title: 'Every team', desc: 'Not just one franchise. Stoa is building infrastructure for the entire landscape.' },
          ].map((card, i) => (
            <ScrollReveal key={card.title} delay={i * 0.08}>
              <div className="bg-surface-raised border border-surface-border rounded-2xl p-6 h-full">
                <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{card.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

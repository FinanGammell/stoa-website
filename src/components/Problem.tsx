import ScrollReveal from './ScrollReveal'

export default function Problem() {
  return (
    <section id="problem" className="py-24 md:py-36" aria-label="The Problem">
      <div className="max-w-[1000px] mx-auto px-6">
        <ScrollReveal>
          <p className="text-brand text-sm font-semibold tracking-wide uppercase mb-4">The Problem</p>
          <h2 className="text-4xl md:text-6xl font-black tracking-[-0.035em] leading-[1.05] mb-6 max-w-3xl">
            College sports is being sold off to private equity.
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl leading-relaxed mb-16">
            Post-NIL, top programs run massive deficits. PE firms see the gap — and they're filling it with predatory capital that strips schools of control and alienates the fans who built these programs.
          </p>
        </ScrollReveal>

        {/* Stat cards — Robinhood-style feature grid */}
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { stat: '$20M+', label: 'Annual deficits at top programs', desc: 'NIL costs have exploded operating budgets beyond what schools can sustain.' },
            { stat: '7.8M', label: 'Fewer fans in seats', desc: 'College football attendance has declined steadily over the past decade.' },
            { stat: '25%', label: 'PE return demands', desc: 'Private equity firms extract 15–25% returns — schools pay the price.' },
          ].map((card) => (
            <ScrollReveal key={card.stat}>
              <div className="bg-surface-raised border border-surface-border rounded-2xl p-6 h-full">
                <p className="text-3xl md:text-4xl font-black tracking-tight text-brand mb-2">{card.stat}</p>
                <p className="text-sm font-semibold text-white mb-2">{card.label}</p>
                <p className="text-sm text-zinc-500 leading-relaxed">{card.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

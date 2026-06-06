import ScrollReveal from './ScrollReveal'

const points = [
  { icon: '01', title: 'Ruinous cost of capital', desc: 'PE demands 15–25% returns. Schools mortgage their future for a short-term cash injection.' },
  { icon: '02', title: 'Predatory governance rights', desc: 'Board seats. Veto rights. Operational control. PE erodes institutional autonomy.' },
  { icon: '03', title: 'Politically toxic', desc: 'The PROTECT Act. The SAFE Act. Executive orders. PE in college sports may soon be illegal.' },
]

export default function WhyPEFails() {
  return (
    <section className="py-24 md:py-36 bg-surface" aria-label="Why PE Fails">
      <div className="max-w-[1000px] mx-auto px-6">
        <ScrollReveal>
          <h2 className="text-4xl md:text-6xl font-black tracking-[-0.035em] leading-[1.05] mb-14 max-w-2xl">
            Private equity is the wrong answer.
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-4">
          {points.map((p, i) => (
            <ScrollReveal key={p.icon} delay={i * 0.08}>
              <div className="bg-surface-raised border border-surface-border rounded-2xl p-6 h-full flex flex-col">
                <span className="text-xs font-mono text-brand/50 mb-4">{p.icon}</span>
                <h3 className="text-lg font-bold text-white mb-2">{p.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{p.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

import ScrollReveal from './ScrollReveal'

const steps = [
  { num: '1', title: 'Fans invest', desc: 'Buy equity stakes in teams you love.' },
  { num: '2', title: 'Engagement surges', desc: 'Owners show up, buy tickets, spread the word.' },
  { num: '3', title: 'Revenue grows', desc: 'Ticket sales, merch, media exposure all climb.' },
  { num: '4', title: 'Programs thrive', desc: 'Better funding, better recruiting, stronger culture.' },
]

export default function Flywheel() {
  return (
    <section className="py-24 md:py-36" aria-label="The Flywheel">
      <div className="max-w-[1000px] mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-6xl font-black tracking-[-0.035em] leading-[1.05] mb-4">
              The flywheel
            </h2>
            <p className="text-lg text-zinc-400 max-w-lg mx-auto">
              Ownership creates engagement. Engagement creates revenue. Revenue creates winning programs. And winning brings more fans.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {steps.map((s, i) => (
            <ScrollReveal key={s.num} delay={i * 0.08}>
              <div className="bg-surface-raised border border-surface-border rounded-2xl p-6 text-center h-full relative">
                <span className="text-5xl font-black text-brand/10 absolute top-4 right-5">{s.num}</span>
                <div className="relative">
                  <p className="text-base font-bold text-white mb-2 mt-6">{s.title}</p>
                  <p className="text-sm text-zinc-500">{s.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

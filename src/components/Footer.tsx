import StoaLogo from './StoaLogo'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.04] py-10 bg-surface" role="contentinfo">
      <div className="max-w-[1000px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <StoaLogo className="text-xl text-zinc-600" />
        <div className="flex gap-6 text-sm text-zinc-600">
          <a href="#problem" className="hover:text-white transition-colors">About</a>
          <a href="#solution" className="hover:text-white transition-colors">How it Works</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
        <p className="text-xs text-zinc-700">&copy; {new Date().getFullYear()} Stoa</p>
      </div>
    </footer>
  )
}

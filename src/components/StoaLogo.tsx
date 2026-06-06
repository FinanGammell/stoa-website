export default function StoaLogo({ className = '' }: { className?: string }) {
  return (
    <span className={`font-sans font-black tracking-[-0.06em] select-none ${className}`} aria-label="Stoa">
      Stoa
    </span>
  )
}

Build a single-page marketing website for Stoa, a fintech startup. Production-grade, one-shot. Stack: React + Vite + TypeScript, Tailwind, Framer Motion for scroll/parallax, react-three-fiber + drei for 3D. Deploy-ready (static build).

## What Stoa is
Stoa lets sports fans buy and sell real equity stakes in their favorite college and pro teams — tradeable like stocks on a secondary market. It's the alternative to private equity invading college athletics post-NIL. The Green Bay Packers fan-ownership model, made real and liquid.

## The core narrative (this IS the site)
The homepage is one continuous scroll-driven story with 3D parallax. Each section is a "scene" that animates in as the user scrolls. Build it as a pinned/scroll-jacked sequence (smooth, not janky — use Lenis for smooth scroll + Framer Motion useScroll/useTransform tied to scroll progress). Sections in order:

Above all make sure the focus in on revitalizing college fan bases above even capital solutions

1. HERO — Stoa wordmark, one-line punch ("Own the team. Not just the jersey." or similar — write 2-3 options). 3D element behind/around it: an abstract column/stoa (Greek colonnade) or a slow-rotating geometric form rendered in three.js. Minimal text. Scroll cue.

2. THE PROBLEM — "College sports is being privatized." Post-NIL, top programs run deficits. PE firms are filling the gap. Parallax layers move at different depths as this reveals.

3. WHY PE FAILS — three stacked points that animate in sequentially: high cost of capital, predatory governance rights, morally/politically toxic (PROTECT Act, SAFE Act, executive orders — PE may soon be illegal). Keep copy tight.

4. THE DECLINE — one striking stat on fan disengagement (in-person college football attendance has declined over the past decade). Big number, dramatic reveal.

5. THE SOLUTION — Stoa. Fans invest in a real stake; buy/sell equity contracts on a secondary market. Stoa retains no equity, so for schools: ultra-low cost of capital, zero governance overreach, no moral/political fallout. Show the buy/sell/trade concept visually (abstract, not a fake trading UI unless it looks premium).

6. THE FLYWHEEL — fan-aligned ownership → engagement → ticket sales, merch, exposure → revitalized program. Show as a loop/cycle animation.

7. THE VISION — "Everyone wants the Packers model. We're making it real." Closing emotional beat.

8. FUNNEL / CONTACT (bottom) — two clear paths side by side:
   - Schools: "Set up a call" → form (name, school, role, email, message) + book-a-call CTA
   - Fans: "Join the waitlist" → email capture
   Wire forms to a placeholder submit handler (console.log + success state); leave a clear TODO comment for backend/Formspree integration.

## Nav
Fixed top nav: Stoa logo left; links right (Problem, Solution, Vision, Contact). "Contact" opens the same dual funnel (schools call + fan waitlist) — either scroll-to-section or a modal containing both. Nav goes translucent/solid on scroll.

## Design language
Modern fintech — reference Ramp, Robinhood, Polymarket, Haptic. That means: restrained palette, heavy negative space, crisp typography (a clean grotesk like Inter/Geist for body, something with more character for display), subtle grain/gradient, confident motion. NOT busy, NOT generic-startup. Stoa identity leans on the Greek stoa/colonnade and stoicism — columns, structure, permanence — interpreted minimally and modernly, not literally/kitschy. Pick a primary accent (suggest a deep ink or stone neutral base + one bold accent) and commit to it. Dark mode default reads well here.

## Assets
Generate/procedurally create all visuals — three.js geometry, SVG, CSS gradients. No external image dependencies. Make a simple SVG Stoa logo/wordmark. Use placeholder geometry where 3D models would go.

## Quality bar
- Buttery scroll, 60fps, respect prefers-reduced-motion (fall back to fade-ins, no scroll-jacking).
- Fully responsive; on mobile, simplify parallax to layered fades rather than heavy 3D if perf suffers.
- Accessible: semantic HTML, focusable forms, aria labels.
- Tight copy throughout — write it yourself, punchy and confident, never filler.
- Single cohesive file structure, clean components, no dead code.

Set up the project, install deps, build it end to end, and give me run instructions.
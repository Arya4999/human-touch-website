import { useState } from "react";
import { SectionHead } from "./SectionHead";

const stops = [
  { n: "Discover", s: "Find Your Direction", d: "Turn up to an open session. Pick a domain that makes you curious.", x: 90, y: 300 },
  { n: "Learn", s: "Gather Knowledge", d: "Workshops, peer study groups and a mentor from the senior crew.", x: 280, y: 150 },
  { n: "Build", s: "Create Something New", d: "Your first real project — small, finished, and in front of users.", x: 480, y: 290 },
  { n: "Collaborate", s: "Join The Crew", d: "Ship with a team at a hackathon or on a long-running club project.", x: 690, y: 130 },
  { n: "Innovate", s: "Reach The Treasure", d: "Lead a project of your own and teach the next crew what you learned.", x: 900, y: 260 },
];
const route = "M90 300 C 160 300, 200 150, 280 150 S 400 290, 480 290 S 610 130, 690 130 S 840 260, 900 260";

export function TreasureMap() {
  const [sel, setSel] = useState(0);
  const cur = stops[sel] ?? stops[0]!;
  return (
    <section id="journey" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead kicker="OUR JOURNEY" title="The Treasure Map" />
        <div className="reveal parchment relative border-4 border-double border-ink/30 p-4 shadow-2xl sm:p-8">
          <div className="overflow-x-auto">
            <svg viewBox="0 0 1000 420" className="min-w-[640px] w-full" role="group" aria-label="Club journey map">
              <g fill="none" stroke="var(--ink)" strokeOpacity=".18">
                <path d="M30 60 q 40 -30 90 -5 t 80 10 t 60 -20" /><path d="M760 380 q 50 -40 110 -10 t 90 0" />
                <path d="M560 60 q 30 20 70 0 t 60 0" />
                <ellipse cx="160" cy="390" rx="80" ry="22" /><ellipse cx="770" cy="50" rx="60" ry="18" />
              </g>
              <path d={route} fill="none" stroke="var(--crimson)" strokeWidth="3" strokeDasharray="6 6" strokeLinecap="round" />
              {stops.map((p, i) => {
                const last = i === stops.length - 1;
                const done = i < sel;
                return (
                  <g key={p.n} role="button" tabIndex={0} aria-label={`${i + 1}. ${p.n} — ${p.s}`} aria-pressed={sel === i}
                    onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setSel(i)}
                    className="cursor-pointer outline-hidden" transform={`translate(${p.x} ${p.y})`}>
                    <circle r="34" fill="transparent" />
                    {last ? (
                      <>
                        <circle r="30" fill="var(--gold)" className="anim" style={{ transformOrigin: "center", animation: "goldpulse 3.2s ease-in-out infinite" }} />
                        <g stroke="var(--crimson)" strokeWidth="9" strokeLinecap="round">
                          <path d="M-18 -16 C -6 -4, 6 6, 18 17" /><path d="M17 -18 C 6 -6, -5 6, -17 16" />
                        </g>
                      </>
                    ) : (
                      <g className="transition-transform duration-300" style={{ transform: sel === i ? "scale(1.2)" : undefined }}>
                        <circle r="20" fill={done || sel === i ? "var(--gold)" : "var(--parchment)"} stroke="var(--ink)" strokeWidth="2" />
                        <circle r="14" fill="none" stroke="var(--ink)" strokeOpacity=".5" strokeDasharray="2 2" />
                        <text y="5" textAnchor="middle" fontFamily="Cinzel" fontWeight="700" fontSize="15" fill="var(--ink)">{i + 1}</text>
                      </g>
                    )}
                    <text y={last ? 58 : 48} textAnchor="middle" fontFamily="Cinzel" fontWeight="700" fontSize="18" fill="var(--ink)">{p.n}</text>
                  </g>
                );
              })}
              <g transform="translate(950 80)" stroke="var(--ink)" strokeOpacity=".5" fill="none">
                <circle r="28" /><path d="M0 -36 L5 0 0 36 -5 0Z" fill="var(--ink)" fillOpacity=".4" />
                <text y="-40" textAnchor="middle" fontFamily="Cinzel" fontSize="12" fill="var(--ink)" stroke="none">N</text>
              </g>
            </svg>
          </div>
          <div className="mt-4 grid gap-1 border-t border-ink/25 pt-5 sm:grid-cols-[auto_1fr] sm:items-baseline sm:gap-6" aria-live="polite">
            <p className="font-heading text-sm font-bold tracking-[0.2em] text-crimson">STOP {sel + 1} OF 5 · {cur.s.toUpperCase()}</p>
            <p className="text-ink/85">{cur.d}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

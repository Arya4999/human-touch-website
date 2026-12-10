import { Anchor, SmallCompass } from "./icons";
import { SectionHead } from "./SectionHead";

const pillars = [
  { t: "Innovation", d: "We chase ideas nobody assigned us, and finish them." },
  { t: "Collaboration", d: "Every project ships with a crew, never a lone sailor." },
  { t: "Technical Excellence", d: "Code reviews, real deadlines, honest feedback." },
  { t: "Creativity", d: "Design, story and engineering sit at the same table." },
  { t: "Learning & Growth", d: "Seniors teach juniors. Juniors eventually out-sail them." },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead kicker="LOG ENTRY · EST. 2019" title="Our Story" />
        <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr]">
          <article className="reveal parchment relative p-8 shadow-2xl sm:p-12" style={{ clipPath: "polygon(0 1%, 3% 0, 97% 1%, 100% 0, 99% 50%, 100% 99%, 96% 100%, 4% 99%, 0 100%, 1% 50%)" }}>
            <SmallCompass aria-hidden className="absolute right-6 top-6 h-10 w-10 opacity-25" />
            <p className="font-heading text-sm font-bold tracking-[0.2em] text-crimson">FROM THE CAPTAIN'S LOG</p>
            <p className="mt-5 text-lg leading-relaxed first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-6xl first-letter:leading-none">
              InnoTech Club began as six students in a borrowed lab, arguing about whether a weekend was long enough to build a working app. It was, barely. Today we are a crew of developers, designers, tinkerers and problem-solvers who meet every week to build, teach and ship things that matter to the people around us.
            </p>
            <p className="mt-4 leading-relaxed text-ink/80">
              We don't ask for experience to join — only curiosity and the willingness to stay until the bug is fixed.
            </p>
            <div className="mt-8 flex items-center gap-3 text-ink/60">
              <Anchor className="h-5 w-5" /><span className="h-px flex-1 bg-ink/30" />
              <span className="font-heading text-xs tracking-[0.2em]">340+ CREW · 60 PROJECTS · 7 YEARS</span>
            </div>
          </article>
          <ul className="grid gap-3">
            {pillars.map((p, i) => (
              <li key={p.t} className="reveal group flex items-start gap-5 border border-gold/20 bg-surface/60 p-5 transition-colors hover:border-gold/60" style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="w-10 shrink-0 font-display text-2xl text-gold/70">{["I", "II", "III", "IV", "V"][i]}</span>
                <div>
                  <h3 className="font-heading text-lg font-bold tracking-wide text-foreground">{p.t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

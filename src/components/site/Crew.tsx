import { Github, Linkedin, Twitter } from "lucide-react";
import { crew } from "./data";
import { SkullCoin } from "./icons";
import { SectionHead } from "./SectionHead";

export function Crew() {
  return (
    <section id="crew" className="border-y border-gold/15 bg-surface/30 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead kicker="THE CREW" title="Meet the Crew" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {crew.map((m, i) => (
            <article key={m.name} className="reveal group relative border border-gold/25 bg-surface p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold/70" style={{ transitionDelay: `${(i % 4) * 70}ms` }}>
              <SkullCoin aria-hidden className="absolute right-4 top-4 h-8 w-8 transition-transform duration-700 group-hover:rotate-[360deg]" />
              <div className="mx-auto grid h-24 w-24 place-items-center rounded-full border-2 border-gold/60 bg-background font-heading text-2xl font-bold text-gold ring-4 ring-background">
                {m.initials}
              </div>
              <h3 className="mt-5 font-heading text-lg font-bold text-foreground">{m.name}</h3>
              <p className="mt-1 font-ui text-xs font-bold uppercase tracking-[0.2em] text-gold">{m.role}</p>
              <p className="mt-2 text-sm text-muted-foreground">{m.domain}</p>
              <div className="mt-5 flex justify-center gap-2">
                {[Github, Linkedin, Twitter].map((I, k) => (
                  <a key={k} href="#crew" aria-label={`${m.name} on ${["GitHub", "LinkedIn", "X"][k]}`} className="grid h-10 w-10 place-items-center border border-gold/20 text-muted-foreground transition-colors hover:border-gold hover:text-gold">
                    <I className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

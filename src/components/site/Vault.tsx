import { ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { projects } from "./data";
import { Art } from "./Art";
import { SectionHead } from "./SectionHead";

export function Vault() {
  return (
    <section id="vault" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead kicker="TREASURE VAULT" title="Our Treasure Vault" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <article key={p.title} className="reveal group border border-gold/20 bg-surface transition-all duration-300 hover:border-gold">
              <div className="overflow-hidden">
                <Art kind={p.art} seed={i + 1} className="h-44 transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl font-bold text-foreground">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/75">{p.desc}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li key={t} className="border border-teal/40 px-2.5 py-1 font-ui text-[11px] font-semibold text-teal">{t}</li>
                  ))}
                </ul>
                <button onClick={() => toast(`${p.title}: case study coming soon.`)} className="mt-6 inline-flex items-center gap-2 font-ui text-xs font-bold tracking-[0.2em] text-gold transition-colors hover:text-gold-bright">
                  EXPLORE PROJECT <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

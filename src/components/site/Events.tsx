import { useState } from "react";
import { CalendarDays, MapPin, Users } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { events, type ClubEvent, type EventCategory } from "./data";
import { Art } from "./Art";
import { SectionHead } from "./SectionHead";

const cats: ("All" | EventCategory)[] = ["All", "Hackathon", "Workshop", "Talk", "Social"];

export function Events() {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const [open, setOpen] = useState<ClubEvent | null>(null);
  const [joined, setJoined] = useState<string[]>([]);
  const list = cat === "All" ? events : events.filter((e) => e.category === cat);

  const register = (e: ClubEvent) => {
    if (joined.includes(e.id)) return;
    setJoined([...joined, e.id]);
    toast.success(`You're on the manifest for ${e.title}.`);
  };

  return (
    <section id="events" className="relative border-y border-gold/15 bg-surface/30 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead kicker="THE TREASURE HUNT" title="Upcoming Expeditions" />
        <div role="tablist" aria-label="Filter expeditions" className="reveal mb-12 flex flex-wrap justify-center gap-2">
          {cats.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
              className={`h-10 border px-5 font-ui text-xs font-bold uppercase tracking-[0.18em] transition-colors ${cat === c ? "border-gold bg-gold text-background" : "border-gold/30 text-muted-foreground hover:border-gold hover:text-gold"}`}>
              {c}
            </button>
          ))}
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((e, i) => (
            <article key={e.id} className="group flex flex-col border border-gold/25 bg-background transition-all duration-300 hover:-translate-y-1 hover:border-gold/70">
              <Art kind={e.art} seed={i} className="h-40" />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-ui text-[11px] font-bold uppercase tracking-[0.2em] text-teal">{e.category}</span>
                  <span className="font-ui text-xs text-muted-foreground">{e.date}</span>
                </div>
                <h3 className="mt-3 font-heading text-xl font-bold leading-snug text-foreground">{e.title}</h3>
                <p className="mt-1 font-ui text-xs text-muted-foreground">{e.time}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/75">{e.blurb}</p>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <button onClick={() => setOpen(e)} className="h-11 border border-gold/50 font-ui text-xs font-bold tracking-wider text-gold transition-colors hover:bg-gold/10">VIEW DETAILS</button>
                  <button onClick={() => register(e)} className="h-11 bg-gold font-ui text-xs font-bold tracking-wider text-background transition-colors hover:bg-gold-bright disabled:bg-teal" disabled={joined.includes(e.id)}>
                    {joined.includes(e.id) ? "ON BOARD ✓" : "REGISTER"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="parchment max-w-xl rounded-none border-2 border-gold p-0 text-ink">
          {open && (
            <>
              <Art kind={open.art} seed={2} className="h-36" />
              <div className="p-7">
                <p className="font-ui text-[11px] font-bold uppercase tracking-[0.25em] text-crimson">{open.category} · Expedition</p>
                <DialogTitle className="mt-2 font-display text-2xl leading-tight text-ink">{open.title}</DialogTitle>
                <DialogDescription className="mt-4 text-base leading-relaxed text-ink/80">{open.details}</DialogDescription>
                <ul className="mt-6 grid gap-2 border-y border-ink/20 py-4 font-ui text-sm">
                  <li className="flex items-center gap-3"><CalendarDays className="h-4 w-4 text-crimson" /> {open.date} · {open.time}</li>
                  <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-crimson" /> {open.place}</li>
                  <li className="flex items-center gap-3"><Users className="h-4 w-4 text-crimson" /> {open.seats} berths available</li>
                </ul>
                <button onClick={() => register(open)} disabled={joined.includes(open.id)} className="mt-6 h-12 w-full bg-ink font-ui text-sm font-bold tracking-[0.2em] text-parchment transition-colors hover:bg-crimson disabled:bg-teal">
                  {joined.includes(open.id) ? "YOU'RE ON BOARD" : "JOIN THIS EXPEDITION"}
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

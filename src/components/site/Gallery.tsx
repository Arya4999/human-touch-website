import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { SectionHead } from "./SectionHead";
import p1 from "@/assets/recruitment-1.jpg.asset.json";
import p2 from "@/assets/recruitment-2.jpg.asset.json";
import p3 from "@/assets/recruitment-3.jpg.asset.json";
import p4 from "@/assets/recruitment-4.jpg.asset.json";
import p5 from "@/assets/recruitment-5.jpg.asset.json";
import p6 from "@/assets/recruitment-6.jpg.asset.json";
import p7 from "@/assets/recruitment-7.jpg.asset.json";
import p8 from "@/assets/recruitment-8.jpg.asset.json";
import p9 from "@/assets/recruitment-9.jpg.asset.json";

const photos = [
  { src: p1.url, cap: "Opening address to the new recruits" },
  { src: p3.url, cap: "Interview round, panel one" },
  { src: p7.url, cap: "A full hall for the recruitment drive" },
  { src: p4.url, cap: "Candidates face the panel" },
  { src: p6.url, cap: "Laptops out — portfolio review" },
  { src: p8.url, cap: "Briefing before the technical round" },
  { src: p5.url, cap: "Interview round, panel two" },
  { src: p2.url, cap: "Faculty session with the crew" },
  { src: p9.url, cap: "Waiting for the next round" },
];

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const cur = open === null ? undefined : photos[open];
  return (
    <section id="log" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead kicker="SHIP'S LOG · RECRUITMENT 2026" title="Signing On New Hands" />
        <div className="columns-2 gap-4 md:columns-3">
          {photos.map((p, i) => (
            <button key={p.src} onClick={() => setOpen(i)} className="reveal group mb-4 block w-full break-inside-avoid border border-gold/25 bg-surface p-2 text-left transition-colors hover:border-gold">
              <div className="overflow-hidden">
                <img src={p.src} alt={p.cap} loading="lazy" className="w-full sepia-[.25] transition duration-700 group-hover:scale-105 group-hover:sepia-0" />
              </div>
              <p className="px-1 pb-1 pt-3 font-heading text-xs tracking-wider text-muted-foreground group-hover:text-gold">{p.cap}</p>
            </button>
          ))}
        </div>
      </div>
      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-4xl rounded-none border-gold bg-background p-3">
          {cur && (
            <>
              <img src={cur.src} alt={cur.cap} className="max-h-[78vh] w-full object-contain" />
              <DialogTitle className="px-1 pt-2 font-heading text-sm tracking-wider text-gold">{cur.cap}</DialogTitle>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

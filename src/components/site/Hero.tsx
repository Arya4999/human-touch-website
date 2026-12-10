import hero from "@/assets/hero-ship.jpg.asset.json";
import { CompassRose } from "./icons";

const motes = Array.from({ length: 14 }, (_, i) => ({ left: (i * 37) % 100, delay: (i * 1.3) % 9, dur: 9 + (i % 5) * 2 }));

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <img src={hero.url} alt="A galleon sailing through fog on a moonlit sea" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[70%_center]" />
      <div className="absolute inset-0 bg-linear-to-r from-background via-background/80 to-background/10" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {motes.map((m, i) => (
          <span key={i} className="anim absolute bottom-10 h-1 w-1 rounded-full bg-gold/60" style={{ left: `${m.left}%`, animation: `drift ${m.dur}s linear ${m.delay}s infinite` }} />
        ))}
      </div>
      <CompassRose aria-hidden className="absolute -right-24 top-1/2 hidden h-[520px] w-[520px] -translate-y-1/2 text-gold/10 md:block" />

      <div className="relative mx-auto w-full max-w-7xl px-4 pt-24 sm:px-6">
        <div className="max-w-2xl">
          <p className="rise flex items-center gap-3 font-ui text-xs font-bold tracking-[0.35em] text-gold" style={{ animationDelay: ".1s" }}>
            <span className="h-px w-10 bg-gold" /> THE CREW OF INNOVATION
          </p>
          <h1 className="rise mt-6 font-display text-4xl leading-[1.1] text-foreground sm:text-6xl" style={{ animationDelay: ".3s" }}>
            Where Technology <span className="text-gold">Meets</span> Adventure
          </h1>
          <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-foreground/80" style={{ animationDelay: ".55s" }}>
            Explore. Innovate. Create. Welcome to InnoTech Club — where curious minds become creators and ideas turn into reality.
          </p>
          <div className="rise mt-10 flex flex-col gap-4 sm:flex-row" style={{ animationDelay: ".8s" }}>
            <a href="#contact" className="inline-flex h-12 items-center justify-center bg-gold px-8 font-ui text-sm font-bold tracking-[0.2em] text-background transition-colors hover:bg-gold-bright">
              JOIN THE CREW
            </a>
            <a href="#about" className="inline-flex h-12 items-center justify-center border border-gold/60 px-8 font-ui text-sm font-bold tracking-[0.2em] text-gold transition-colors hover:border-gold hover:bg-gold/10">
              EXPLORE OUR WORLD
            </a>
          </div>
        </div>
      </div>

      <a href="#about" aria-label="Scroll to Our Story" className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-gold/80 hover:text-gold">
        <span className="font-ui text-[10px] tracking-[0.4em]">SET SAIL</span>
        <svg viewBox="0 0 20 34" className="anim h-9 w-5" style={{ animation: "bob 2.4s ease-in-out infinite" }} fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M10 1v26M4 21l6 8 6-8" /><circle cx="10" cy="5" r="2.5" />
        </svg>
      </a>
    </section>
  );
}

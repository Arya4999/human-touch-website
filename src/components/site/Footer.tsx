import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { CompassRose } from "./icons";

export function Footer() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 800);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <footer className="wood border-t border-gold/30 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 text-center sm:px-6">
        <CompassRose className="h-12 w-12 text-gold" />
        <p className="font-heading tracking-[0.25em] text-foreground">INNOTECH CLUB</p>
        <p className="text-sm text-muted-foreground">Room 214, Innovation Block · Meets every Friday, 5 PM</p>
        <div className="gold-rule w-48" />
        <p className="font-ui text-xs text-muted-foreground">© 2026 InnoTech Club. Fair winds, clean commits.</p>
      </div>
      <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0 })}
        className={`fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center border border-gold bg-background text-gold transition-all hover:bg-gold hover:text-background ${show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}>
        <ArrowUp className="h-5 w-5" />
      </button>
    </footer>
  );
}

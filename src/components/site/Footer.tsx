import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import logo from "@/assets/innotech-logo.jpg.asset.json";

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
        <img src={logo.url} alt="InnoTech — Pioneering Tomorrow's Tech Today" loading="lazy" className="h-32 w-auto" />
        <p className="text-sm text-muted-foreground">CSE Department · GIET, Rayagada, Odisha</p>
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

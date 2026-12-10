import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { CompassRose, Helm, MapIcon, SmallCompass, Skull, Chest, Spyglass } from "./icons";

const links = [
  { id: "home", label: "Home", Icon: Helm },
  { id: "about", label: "About", Icon: SmallCompass },
  { id: "events", label: "Expeditions", Icon: MapIcon },
  { id: "crew", label: "The Crew", Icon: Skull },
  { id: "vault", label: "Treasure Vault", Icon: Chest },
  { id: "contact", label: "Contact", Icon: Spyglass },
];

export function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      let cur = "home";
      for (const l of links) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top < 140) cur = l.id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const idx = links.findIndex((l) => l.id === active);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${scrolled ? "wood border-gold/40" : "border-transparent bg-background/30"}`}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="#home" className="group flex min-w-0 items-center gap-3">
          <CompassRose
            className="h-9 w-9 shrink-0 text-gold transition-transform duration-700 group-hover:rotate-45"
            style={{ transform: `rotate(${idx * 60}deg)` }}
          />
          <span className="truncate font-heading text-lg font-bold tracking-[0.18em] text-foreground">
            INNOTECH <span className="text-gold">CLUB</span>
          </span>
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map(({ id, label, Icon }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`relative flex items-center gap-2 px-3 py-2 font-ui text-[13px] font-semibold uppercase tracking-wider transition-colors ${active === id ? "text-gold" : "text-muted-foreground hover:text-foreground"}`}
              >
                <Icon className="h-4 w-4" />
                {label}
                <span className={`absolute inset-x-3 -bottom-0.5 h-px bg-gold transition-transform duration-300 ${active === id ? "scale-x-100" : "scale-x-0"}`} />
              </a>
            </li>
          ))}
        </ul>
        <button aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center border border-gold/40 text-gold lg:hidden">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      {open && (
        <ul className="wood border-t border-gold/30 px-4 py-3 lg:hidden">
          {links.map(({ id, label, Icon }) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)} className={`flex items-center gap-3 border-b border-gold/10 py-3.5 font-ui text-sm font-semibold uppercase tracking-wider ${active === id ? "text-gold" : "text-foreground"}`}>
                <Icon className="h-5 w-5" /> {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

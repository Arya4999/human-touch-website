import { SmallCompass } from "./icons";

export function SectionHead({ kicker, title, tone = "dark" }: { kicker: string; title: string; tone?: "dark" | "light" }) {
  return (
    <div className="reveal mx-auto mb-14 max-w-2xl text-center">
      <p className={`font-ui text-xs font-bold tracking-[0.35em] ${tone === "dark" ? "text-gold" : "text-crimson"}`}>{kicker}</p>
      <h2 className={`mt-4 font-display text-3xl sm:text-5xl ${tone === "dark" ? "text-foreground" : "text-ink"}`}>{title}</h2>
      <div className="mx-auto mt-6 flex max-w-xs items-center gap-3 text-gold">
        <span className="gold-rule flex-1" /><SmallCompass className="h-5 w-5" /><span className="gold-rule flex-1" />
      </div>
    </div>
  );
}

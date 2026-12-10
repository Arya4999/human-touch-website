import { Anchor, Chest, Helm, MapIcon, SmallCompass, Spyglass } from "./icons";

const map = { chest: Chest, map: MapIcon, compass: SmallCompass, anchor: Anchor, spyglass: Spyglass, helm: Helm };
export type ArtKind = keyof typeof map;

export function Art({ kind, seed = 0, className = "" }: { kind: ArtKind; seed?: number; className?: string }) {
  const Icon = map[kind];
  return (
    <div className={`parchment relative overflow-hidden ${className}`}>
      <svg aria-hidden className="absolute inset-0 h-full w-full text-ink/25" viewBox="0 0 200 120" preserveAspectRatio="none">
        <path d={`M-5 ${80 + seed * 3} C 40 ${40 + seed * 5}, 80 110, 120 ${60 - seed * 2} S 190 ${30 + seed * 4}, 210 50`} fill="none" stroke="currentColor" strokeDasharray="4 4" />
        <path d={`M20 ${20 + seed * 6} q 15 -10 30 0 t 30 0`} fill="none" stroke="currentColor" />
        <path d="M150 90 q 10 -8 20 0 t 20 0" fill="none" stroke="currentColor" />
      </svg>
      <Icon className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 text-ink/70" />
      <span className="absolute bottom-3 right-4 font-display text-xl text-crimson">✕</span>
    </div>
  );
}

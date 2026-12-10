import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function CompassRose(props: P) {
  return (
    <svg viewBox="0 0 100 100" {...props}>
      <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="1 3" />
      {Array.from({ length: 32 }).map((_, i) => (
        <line key={i} x1="50" y1="4" x2="50" y2={i % 4 === 0 ? 11 : 8} stroke="currentColor" strokeWidth="0.8" transform={`rotate(${i * 11.25} 50 50)`} />
      ))}
      <g opacity="0.55">
        <path d="M50 22 54 50 50 78 46 50Z" fill="currentColor" transform="rotate(45 50 50)" />
        <path d="M50 22 54 50 50 78 46 50Z" fill="currentColor" transform="rotate(-45 50 50)" />
      </g>
      <path d="M50 10 56 50 50 90 44 50Z" fill="currentColor" />
      <path d="M10 50 50 44 90 50 50 56Z" fill="currentColor" />
      <path d="M50 10 50 90" stroke="var(--background)" strokeWidth="0.6" />
      <path d="M10 50 90 50" stroke="var(--background)" strokeWidth="0.6" />
      <circle cx="50" cy="50" r="4" fill="var(--background)" stroke="currentColor" />
      <text x="50" y="21" textAnchor="middle" fontSize="7" fontFamily="Cinzel" fill="var(--background)">N</text>
    </svg>
  );
}

export function Helm(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <circle cx="12" cy="12" r="6.5" /><circle cx="12" cy="12" r="2" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line key={a} x1="12" y1="1.5" x2="12" y2="5.5" transform={`rotate(${a} 12 12)`} />
      ))}
    </svg>
  );
}
export function MapIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" /><path d="M9 4v14M15 6v14" />
      <path d="M17 9l2 2M19 9l-2 2" />
    </svg>
  );
}
export function SmallCompass(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" />
    </svg>
  );
}
export function Skull(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M12 3c-4.4 0-7 2.9-7 6.6 0 2.2 1 3.6 2.2 4.4V17h9.6v-3c1.2-.8 2.2-2.2 2.2-4.4C19 5.9 16.4 3 12 3z" />
      <circle cx="9.3" cy="10" r="1.5" /><circle cx="14.7" cy="10" r="1.5" />
      <path d="M10 17v2M12 17v2M14 17v2M11.3 13.3l.7-1 .7 1" />
      <path d="M3 21l4-2M21 21l-4-2" />
    </svg>
  );
}
export function Chest(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M3 11h18v9H3z" /><path d="M3 11V9a4 4 0 014-4h10a4 4 0 014 4v2" />
      <path d="M7 5v15M17 5v15" /><rect x="10.5" y="10" width="3" height="4" rx=".5" />
    </svg>
  );
}
export function Spyglass(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M3.5 16.5l10-10 4 4-10 10z" /><path d="M13.5 6.5l2-2 4 4-2 2" />
      <path d="M7 13l4 4M19.5 4.5l1-1" />
    </svg>
  );
}
export function Anchor(props: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <circle cx="12" cy="4.5" r="2" /><path d="M12 6.5V21M8 10h8" />
      <path d="M4 14c0 4 3.6 7 8 7s8-3 8-7M4 14l-1.5 1.5M4 14l2 1M20 14l1.5 1.5M20 14l-2 1" />
    </svg>
  );
}
export function SkullCoin(props: P) {
  return (
    <svg viewBox="0 0 40 40" {...props}>
      <circle cx="20" cy="20" r="18" fill="var(--gold)" />
      <circle cx="20" cy="20" r="15" fill="none" stroke="var(--background)" strokeOpacity=".5" strokeDasharray="1.5 2" />
      <g transform="translate(8 8)" fill="none" stroke="var(--background)" strokeWidth="1.6" strokeLinecap="round">
        <path d="M12 4c-3.6 0-5.8 2.4-5.8 5.4 0 1.8.8 3 1.8 3.6V15h8v-2c1-.6 1.8-1.8 1.8-3.6C17.8 6.4 15.6 4 12 4z" />
        <circle cx="9.8" cy="9.6" r="1.1" fill="var(--background)" /><circle cx="14.2" cy="9.6" r="1.1" fill="var(--background)" />
      </g>
    </svg>
  );
}

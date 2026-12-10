import { useState, type FormEvent } from "react";
import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import { SectionHead } from "./SectionHead";

type F = { name: string; email: string; subject: string; message: string };
const empty: F = { name: "", email: "", subject: "", message: "" };

export function validate(f: F): Partial<Record<keyof F, string>> {
  const e: Partial<Record<keyof F, string>> = {};
  if (f.name.trim().length < 2) e.name = "Tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "That address won't reach port.";
  if (f.subject.trim().length < 3) e.subject = "Add a short subject.";
  if (f.message.trim().length < 10) e.message = "A few more words, please (10+ characters).";
  return e;
}

export function Contact() {
  const [f, setF] = useState<F>(empty);
  const [err, setErr] = useState<ReturnType<typeof validate>>({});
  const [sent, setSent] = useState(false);

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate(f);
    setErr(e);
    if (Object.keys(e).length === 0) setSent(true);
  };

  const field = (k: keyof F, label: string, area = false) => (
    <div>
      <label htmlFor={k} className="font-ui text-xs font-bold uppercase tracking-[0.2em] text-ink/70">{label}</label>
      {area ? (
        <textarea id={k} rows={5} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!err[k]}
          className="mt-2 w-full resize-none border-b-2 border-ink/30 bg-transparent py-2 text-ink outline-hidden transition-colors focus:border-crimson" />
      ) : (
        <input id={k} type={k === "email" ? "email" : "text"} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!err[k]}
          className="mt-2 h-11 w-full border-b-2 border-ink/30 bg-transparent text-ink outline-hidden transition-colors focus:border-crimson" />
      )}
      {err[k] && <p className="mt-1 font-ui text-xs font-semibold text-crimson">{err[k]}</p>}
    </div>
  );

  return (
    <section id="contact" className="border-t border-gold/15 bg-surface/30 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead kicker="SEND A MESSAGE" title="A Message in a Bottle" />
        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="reveal">
            <svg viewBox="0 0 120 260" className="mx-auto h-72 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <rect x="48" y="8" width="24" height="22" rx="3" fill="var(--ink)" stroke="var(--gold)" />
              <path d="M50 30v26c0 10-30 22-30 54v120c0 14 10 22 24 22h32c14 0 24-8 24-22V110c0-32-30-44-30-54V30" />
              <path d="M40 130c10-6 30-6 40 0v70c-10 6-30 6-40 0z" fill="var(--parchment)" stroke="var(--ink)" />
              <path d="M46 150h28M46 162h24M46 174h28" stroke="var(--ink)" strokeOpacity=".5" />
              <path d="M30 230c20 6 40 6 60 0" strokeOpacity=".4" />
            </svg>
            <p className="mx-auto mt-6 max-w-sm text-center text-muted-foreground">
              Want to join, collaborate, or sponsor an expedition? Seal a note and we'll write back within two days.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              {[{ I: Mail, l: "Email" }, { I: Instagram, l: "Instagram" }, { I: Linkedin, l: "LinkedIn" }, { I: Github, l: "GitHub" }].map(({ I, l }) => (
                <a key={l} href="#contact" aria-label={l} className="grid h-11 w-11 place-items-center border border-gold/30 text-gold transition-colors hover:bg-gold hover:text-background"><I className="h-4 w-4" /></a>
              ))}
            </div>
          </div>
          <div className="reveal parchment p-8 shadow-2xl sm:p-10">
            {sent ? (
              <div className="py-12 text-center" role="status">
                <p className="font-display text-3xl text-ink">The bottle is adrift</p>
                <p className="mx-auto mt-4 max-w-sm text-ink/75">Thanks, {f.name.trim().split(" ")[0]}. Your message is on the tide — expect a reply at {f.email}.</p>
                <button onClick={() => { setF(empty); setSent(false); }} className="mt-8 h-11 border-2 border-ink px-6 font-ui text-xs font-bold tracking-[0.2em] text-ink hover:bg-ink hover:text-parchment">SEND ANOTHER</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="grid gap-6">
                <div className="grid gap-6 sm:grid-cols-2">{field("name", "Name")}{field("email", "Email")}</div>
                {field("subject", "Subject")}
                {field("message", "Message", true)}
                <button type="submit" className="h-12 bg-ink font-ui text-sm font-bold tracking-[0.25em] text-parchment transition-colors hover:bg-crimson">SEND THE MESSAGE</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

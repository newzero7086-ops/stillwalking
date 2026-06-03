import { contact } from "@/lib/content";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-line px-5 py-28 sm:px-8 sm:py-40"
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px fluo-line animate-flicker opacity-50" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sodium/10 blur-[140px]" />

      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal>
          <span className="label text-sodium">{contact.kicker}</span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mx-auto mt-6 max-w-3xl font-serif text-3xl leading-tight text-bone sm:text-5xl">
            {contact.title}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-xl text-base text-bone-dim">{contact.body}</p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-px border border-line bg-line">
            {contact.links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="group flex min-w-[14rem] flex-1 flex-col gap-1 bg-ink-2 px-8 py-6 transition-colors hover:bg-ink-3"
              >
                <span className="font-mono text-[0.65rem] uppercase tracking-wider2 text-fluo-dim">
                  {l.label}
                </span>
                <span className="font-mono text-sm text-bone transition-colors group-hover:text-sodium">
                  {l.value}
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

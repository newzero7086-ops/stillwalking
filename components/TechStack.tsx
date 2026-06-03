import { stack } from "@/lib/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function TechStack() {
  return (
    <section
      id="stack"
      className="relative border-t border-line px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="absolute inset-0 dotgrid opacity-20" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHead kicker={stack.kicker} title={stack.title} intro={stack.intro} />

        <div className="mt-16 grid gap-px border border-line bg-line lg:grid-cols-2">
          {stack.ai.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.05}>
              <div className="group flex items-center justify-between gap-6 bg-ink-2 px-7 py-6 transition-colors hover:bg-ink-3">
                <span className="font-mono text-sm text-bone">{a.name}</span>
                <span className="text-right text-sm text-bone-dim">{a.role}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <span className="label text-fluo-dim">SITE BUILT WITH</span>
            {stack.web.map((w) => (
              <span
                key={w}
                className="border border-line px-3 py-1.5 font-mono text-[0.7rem] text-bone-dim"
              >
                {w}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

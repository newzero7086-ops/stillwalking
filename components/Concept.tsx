import { concept } from "@/lib/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Concept() {
  return (
    <section id="concept" className="border-t border-line px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHead kicker={concept.kicker} title={concept.title} />

        <div className="mt-10 max-w-prose2 space-y-5">
          {concept.body.map((p, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <p className="text-base leading-relaxed text-bone-dim sm:text-lg">{p}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-px border border-line bg-line md:grid-cols-2">
          {concept.pillars.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.07}>
              <div className="group h-full bg-ink-2 p-8 transition-colors hover:bg-ink-3">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs tracking-wider2 text-fluo-dim">
                    {p.n}
                  </span>
                  <span className="h-1.5 w-1.5 bg-sodium opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <h3 className="mt-4 font-serif text-xl text-bone">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-bone-dim">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

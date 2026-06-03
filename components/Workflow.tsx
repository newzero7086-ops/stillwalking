import { workflow } from "@/lib/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Workflow() {
  return (
    <section
      id="workflow"
      className="border-t border-line px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHead
          kicker={workflow.kicker}
          title={workflow.title}
          intro={workflow.intro}
        />

        <div className="mt-16 space-y-px bg-line">
          {workflow.stages.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.06}>
              <div className="group grid gap-6 bg-ink-2 p-8 transition-colors hover:bg-ink-3 md:grid-cols-[auto_1fr_1.2fr] md:items-start md:gap-10">
                <div className="flex items-center gap-4 md:flex-col md:items-start">
                  <span className="font-serif text-5xl text-fluo-dim transition-colors group-hover:text-sodium">
                    {s.n}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-2xl text-bone">{s.title}</h3>
                  <p className="mt-2 font-mono text-[0.7rem] uppercase tracking-wider2 text-fluo">
                    {s.tools}
                  </p>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-bone-dim">
                    {s.note}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 md:justify-end">
                  {s.build.map((b) => (
                    <span
                      key={b}
                      className="border border-line px-3 py-1.5 font-mono text-[0.7rem] text-bone-dim transition-colors group-hover:border-fluo-dim"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { roadmap } from "@/lib/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const statusStyle: Record<string, string> = {
  DONE: "border-fluo text-fluo",
  "IN PROGRESS": "border-sodium text-sodium",
  NEXT: "border-bone-dim text-bone-dim",
  PLANNED: "border-line text-mute",
  FUTURE: "border-line text-mute",
};

export default function Roadmap() {
  return (
    <section id="roadmap" className="border-t border-line px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHead kicker={roadmap.kicker} title={roadmap.title} />

        <div className="relative mt-16">
          {/* vertical spine */}
          <div className="absolute left-[7px] top-2 h-full w-px bg-line md:left-1/2" />

          <div className="space-y-10">
            {roadmap.items.map((it, i) => {
              const left = i % 2 === 0;
              return (
                <Reveal key={it.phase} delay={i * 0.05}>
                  <div
                    className={`relative grid grid-cols-[auto_1fr] gap-6 md:grid-cols-2 md:gap-12 ${
                      left ? "" : "md:[direction:rtl]"
                    }`}
                  >
                    {/* node */}
                    <div className="absolute left-0 top-2 z-10 md:left-1/2 md:-translate-x-1/2">
                      <span
                        className={`block h-3.5 w-3.5 border bg-ink ${
                          statusStyle[it.status]
                        } ${it.status === "IN PROGRESS" ? "animate-breathe" : ""}`}
                      />
                    </div>

                    {/* spacer on the empty side for desktop */}
                    <div className="hidden md:block" />

                    <div className="ml-7 md:ml-0 md:[direction:ltr]">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs tracking-wider2 text-bone-dim">
                          {it.phase}
                        </span>
                        <span
                          className={`border px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-wider2 ${statusStyle[it.status]}`}
                        >
                          {it.status}
                        </span>
                      </div>
                      <h3 className="mt-3 font-serif text-2xl text-bone">{it.title}</h3>
                      <ul className="mt-4 space-y-2">
                        {it.points.map((pt) => (
                          <li
                            key={pt}
                            className="flex gap-2 text-sm leading-relaxed text-bone-dim"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 bg-fluo-dim" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

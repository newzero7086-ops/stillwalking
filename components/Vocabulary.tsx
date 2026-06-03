import { vocabulary } from "@/lib/content";
import Reveal from "./Reveal";

export default function Vocabulary() {
  return (
    <section className="border-t border-line px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-sodium" />
            <span className="label text-sodium">{vocabulary.kicker}</span>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 font-serif text-3xl text-bone sm:text-4xl">
            {vocabulary.title}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-prose2 text-sm leading-relaxed text-bone-dim">
            {vocabulary.note}
          </p>
        </Reveal>

        <div className="mt-12 border border-line">
          <div className="grid grid-cols-[1fr_auto_2fr] items-center gap-4 border-b border-line bg-ink-3 px-5 py-3 sm:px-8">
            <span className="font-mono text-[0.65rem] uppercase tracking-wider2 text-mute">
              感受 / feeling
            </span>
            <span className="font-mono text-fluo-dim">→</span>
            <span className="font-mono text-[0.65rem] uppercase tracking-wider2 text-mute">
              視覺機制 / for the model
            </span>
          </div>

          {vocabulary.pairs.map((p, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <div className="group grid grid-cols-[1fr_auto_2fr] items-center gap-4 border-b border-line px-5 py-4 transition-colors last:border-b-0 hover:bg-ink-2 sm:px-8">
                <div className="flex flex-col">
                  <span className="font-serif text-bone-dim italic">{p.feel}</span>
                  <span className="mt-1 font-mono text-[0.6rem] uppercase tracking-wider2 text-fluo-dim">
                    {p.cat}
                  </span>
                </div>
                <span className="font-mono text-sodium transition-transform group-hover:translate-x-1">
                  →
                </span>
                <code className="font-mono text-xs text-bone sm:text-sm">{p.visual}</code>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

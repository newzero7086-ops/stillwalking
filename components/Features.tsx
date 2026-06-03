import { features } from "@/lib/content";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Features() {
  return (
    <section
      id="features"
      className="relative border-t border-line px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="absolute inset-0 dotgrid opacity-30" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHead
          kicker={features.kicker}
          title={features.title}
          intro={features.intro}
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {features.items.map((f, i) => (
            <Reveal key={f.tag} delay={i * 0.08}>
              <article className="group relative h-full overflow-hidden border border-line bg-ink-2/80 p-8 backdrop-blur-sm transition-all hover:border-fluo-dim">
                <div className="absolute left-0 top-0 h-full w-px scale-y-0 bg-fluo transition-transform duration-500 group-hover:scale-y-100" />
                <span className="label text-fluo">{f.tag}</span>
                <h3 className="mt-4 font-serif text-2xl text-bone">{f.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-bone-dim">{f.desc}</p>
                <div className="mt-6 border-t border-line pt-4">
                  <span className="font-mono text-[0.7rem] uppercase tracking-wider2 text-mute">
                    {f.meta}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import Reveal from "./Reveal";

export default function SectionHead({
  kicker,
  title,
  intro,
}: {
  kicker: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-3xl">
      <Reveal>
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-fluo" />
          <span className="label text-fluo">{kicker}</span>
        </div>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-5 font-serif text-3xl leading-tight text-bone sm:text-4xl lg:text-5xl">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-prose2 text-base leading-relaxed text-bone-dim">
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}

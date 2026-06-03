"use client";

import { motion } from "framer-motion";
import { site } from "@/lib/content";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.21, 0.5, 0.2, 1] as const },
  },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-20 pt-32 sm:px-8"
    >
      {/* faint horizon line + flicker */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px fluo-line animate-flicker opacity-40" />
      <div className="pointer-events-none absolute -right-40 top-24 h-[28rem] w-[28rem] rounded-full bg-sodium/10 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-10 h-[24rem] w-[24rem] rounded-full bg-fluo/10 blur-[120px]" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto w-full max-w-6xl"
      >
        <motion.div variants={item} className="flex items-center gap-3">
          <span className="h-px w-10 bg-sodium" />
          <span className="label text-sodium">{site.type}</span>
          <span className="label text-mute">{site.year}</span>
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-8 max-w-5xl font-serif text-[2.6rem] font-semibold leading-[1.08] tracking-tight text-bone sm:text-6xl lg:text-7xl"
        >
          {site.tagline}
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-8 max-w-prose2 text-base leading-relaxed text-bone-dim sm:text-lg"
        >
          {site.subline}
        </motion.p>

        <motion.div variants={item} className="mt-12 flex flex-wrap items-center gap-4">
          <a
            href="#concept"
            className="group relative inline-flex items-center gap-2 border border-sodium px-6 py-3 font-mono text-xs uppercase tracking-wider2 text-sodium transition-colors hover:bg-sodium hover:text-ink"
          >
            進入這個世界
            <span className="transition-transform group-hover:translate-x-1">↓</span>
          </a>
          <a
            href="#workflow"
            className="font-mono text-xs uppercase tracking-wider2 text-bone-dim underline-offset-4 transition-colors hover:text-bone hover:underline"
          >
            看 AI 工作流
          </a>
        </motion.div>

        {/* bottom marquee-ish facts */}
        <motion.div
          variants={item}
          className="mt-20 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4"
        >
          {[
            ["可信", "虛構存在"],
            ["模糊", "人格投射"],
            ["低成本", "高真實感"],
            ["台北", "濕度寫實"],
          ].map(([a, b]) => (
            <div key={a} className="bg-ink-2 px-5 py-6">
              <div className="font-serif text-2xl text-bone">{a}</div>
              <div className="mt-1 font-mono text-[0.65rem] uppercase tracking-wider2 text-fluo-dim">
                {b}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

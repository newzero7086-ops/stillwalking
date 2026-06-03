import { site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-line px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 bg-fluo-dim" />
          <span className="font-mono text-sm tracking-wider2 text-bone">{site.name}</span>
        </div>
        <p className="max-w-md font-mono text-[0.65rem] uppercase leading-relaxed tracking-wider2 text-mute">
          一種「真假無法完全分辨」的 AI 視覺存在感 · {site.year}
        </p>
        <span className="font-mono text-[0.65rem] uppercase tracking-wider2 text-mute">
          © {new Date().getFullYear()} {site.name}
        </span>
      </div>
    </footer>
  );
}

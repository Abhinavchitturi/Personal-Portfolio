import type { Achievement } from "@/lib/types";
import { Reveal } from "./Motion";

export function formatMonth(d: string) {
  if (!d) return "";
  const [y, m] = d.split("-");
  if (!m) return y;
  return new Date(Number(y), Number(m) - 1).toLocaleString("en-US", { month: "short", year: "numeric" });
}

const ICON: Record<string, string> = {
  award: "✦",
  sports: "◍",
  hackathon: "⚡",
  certification: "◎",
  academic: "✎",
  publication: "❡",
  other: "◆",
};

export function AchievementRow({ a, index }: { a: Achievement; index: number }) {
  const Inner = (
    <div className="relative grid grid-cols-12 items-center gap-4 px-2 py-7 md:px-4 md:py-9">
      <span className="col-span-2 font-mono text-xs text-dim md:col-span-1">{String(index + 1).padStart(2, "0")}</span>
      <div className="col-span-10 md:col-span-6">
        <h3 className="text-2xl font-medium tracking-[-0.02em] transition-transform duration-500 ease-out-expo group-hover:translate-x-3 md:text-4xl">
          {a.title}
        </h3>
        {a.description && (
          <p className="mt-2 max-w-xl text-sm text-mute md:grid md:grid-rows-[0fr] md:opacity-0 md:transition-all md:duration-500 md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100">
            <span className="overflow-hidden">{a.description}</span>
          </p>
        )}
      </div>
      <span className="col-span-6 col-start-3 text-sm text-mute md:col-span-3 md:col-start-auto">{a.issuer}</span>
      <span className="col-span-4 flex items-center justify-end gap-3 text-right font-mono text-xs uppercase tracking-[0.12em] text-mute md:col-span-2">
        <span className="hidden text-volt md:inline">{ICON[a.category] ?? "◆"}</span>
        {formatMonth(a.date)}
      </span>
    </div>
  );
  return (
    <Reveal as="li" delay={index * 0.05} className="group relative border-b border-line">
      <span className="absolute inset-0 origin-bottom scale-y-0 bg-fg/[0.04] transition-transform duration-500 ease-out-expo group-hover:scale-y-100" aria-hidden />
      {a.url ? (
        <a href={a.url} target="_blank" rel="noreferrer" data-cursor="Open">{Inner}</a>
      ) : (
        Inner
      )}
    </Reveal>
  );
}

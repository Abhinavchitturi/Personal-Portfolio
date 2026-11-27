/** Experience write-up: "- " lines become bullets, a "Stack: a, b, c" line becomes tags. */
export function RoleDetails({ text, className = "" }: { text: string; className?: string }) {
  const lines = text.replace(/\r/g, "").split("\n").map((l) => l.trim()).filter(Boolean);
  const bullets = lines.filter((l) => /^[-*]\s/.test(l)).map((l) => l.replace(/^[-*]\s/, ""));
  const stackLine = lines.find((l) => /^stack:/i.test(l));
  const stack = stackLine ? stackLine.replace(/^stack:\s*/i, "").split(",").map((s) => s.trim()).filter(Boolean) : [];
  const prose = lines.filter((l) => !/^[-*]\s/.test(l) && !/^stack:/i.test(l));
  return (
    <div className={className}>
      {prose.length > 0 && <p className={`text-pretty ${bullets.length ? "text-[1.15em] font-medium leading-snug text-fg" : "text-fg/75"}`}>{prose.join(" ")}</p>}
      {bullets.length > 0 && (
        <ul className={`space-y-3 ${prose.length ? "mt-6" : ""}`}>
          {bullets.map((b) => (
            <li key={b} className="flex gap-3 text-pretty leading-relaxed text-fg/80">
              <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-volt" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
      {stack.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {stack.map((s) => (
            <li key={s} className="rounded-full border border-line-2 px-2.5 py-1 font-mono text-[11px] text-mute">{s}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

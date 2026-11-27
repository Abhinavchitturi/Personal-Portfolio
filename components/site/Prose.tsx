/** Renders admin-written text: blank line = paragraph, "- " = bullet, "## " = heading. */
export function Prose({ text, className = "" }: { text: string; className?: string }) {
  const blocks = text.replace(/\r/g, "").split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className={`space-y-5 text-pretty leading-relaxed ${className}`}>
      {blocks.map((b, i) => {
        const lines = b.split("\n");
        if (lines.every((l) => /^[-*]\s/.test(l.trim()))) {
          return (
            <ul key={i} className="space-y-2.5">
              {lines.map((l, j) => (
                <li key={j} className="flex gap-3">
                  <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-volt" />
                  <span>{l.trim().replace(/^[-*]\s/, "")}</span>
                </li>
              ))}
            </ul>
          );
        }
        if (b.startsWith("## ")) {
          return (
            <h3 key={i} className="pt-4 font-serif text-3xl italic text-fg">
              {b.slice(3)}
            </h3>
          );
        }
        // paragraph possibly followed by bullets
        const firstBullet = lines.findIndex((l) => /^[-*]\s/.test(l.trim()));
        if (firstBullet > 0) {
          return (
            <div key={i} className="space-y-3">
              <p>{lines.slice(0, firstBullet).join(" ")}</p>
              <Prose text={lines.slice(firstBullet).join("\n")} />
            </div>
          );
        }
        return <p key={i}>{lines.join(" ")}</p>;
      })}
    </div>
  );
}

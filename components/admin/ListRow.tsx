import Link from "next/link";
import { ConfirmAction } from "./ActionForm";

export function ListRow({
  href,
  title,
  meta,
  accent,
  onDelete,
  onToggle,
  featured,
  publicHref,
}: {
  href: string;
  title: string;
  meta: string;
  accent?: string;
  onDelete: () => Promise<void>;
  onToggle?: () => Promise<void>;
  featured?: boolean;
  publicHref?: string;
}) {
  return (
    <li className="flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-ink-2/60 p-4 transition hover:border-line-2">
      {accent && <span className="size-3 shrink-0 rounded-full" style={{ background: accent, boxShadow: `0 0 16px ${accent}` }} />}
      <Link href={href} className="min-w-0 flex-1">
        <p className="truncate font-medium">{title}</p>
        <p className="truncate text-sm text-mute">{meta}</p>
      </Link>
      <div className="flex items-center gap-2 text-xs">
        {onToggle && (
          <ConfirmAction
            action={onToggle}
            label={featured ? "★ Featured" : "☆ Feature"}
            className={`rounded-lg border px-3 py-1.5 ${featured ? "border-volt text-volt" : "border-line-2 text-mute hover:text-fg"}`}
          />
        )}
        {publicHref && (
          <Link href={publicHref} target="_blank" className="rounded-lg border border-line-2 px-3 py-1.5 text-mute hover:text-fg">View ↗</Link>
        )}
        <Link href={href} className="rounded-lg border border-line-2 px-3 py-1.5 hover:border-fg">Edit</Link>
        <ConfirmAction
          action={onDelete}
          label="Delete"
          confirmText={`Delete “${title}”? This can't be undone.`}
          className="rounded-lg border border-line-2 px-3 py-1.5 text-ember hover:border-ember"
        />
      </div>
    </li>
  );
}

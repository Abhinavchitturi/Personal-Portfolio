"use client";

import { useState } from "react";
import { Magnetic } from "./Motion";
import { composeUrl, mailtoUrl } from "@/lib/email";

export function EmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const t = document.createElement("textarea");
      t.value = email;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Magnetic>
        <a
          href={composeUrl(email)}
          target="_blank"
          rel="noreferrer"
          data-cursor="Write"
          className="group relative flex items-center gap-4 overflow-hidden rounded-full bg-fg px-8 py-5 text-lg font-medium text-ink md:text-xl"
        >
          <span className="absolute inset-0 translate-y-full rounded-full bg-volt transition-transform duration-500 ease-out-expo group-hover:translate-y-0" />
          <span className="relative">{email}</span>
          <span className="relative transition-transform duration-500 group-hover:rotate-45">↗</span>
        </a>
      </Magnetic>
      <button
        onClick={copy}
        aria-label="Copy email address"
        className="relative grid h-[68px] min-w-[68px] place-items-center rounded-full border border-line-2 px-5 font-mono text-[11px] uppercase tracking-[0.14em] text-mute transition hover:border-fg hover:text-fg"
      >
        {copied ? <span className="text-volt">Copied ✓</span> : "Copy"}
      </button>
      <a href={mailtoUrl(email)} className="px-2 font-mono text-[11px] uppercase tracking-[0.14em] text-dim underline-offset-4 hover:text-fg hover:underline">
        or open mail app
      </a>
    </div>
  );
}

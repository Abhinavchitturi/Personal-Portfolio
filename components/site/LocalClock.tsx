"use client";

import { useEffect, useState } from "react";

/** The visitor sees your local time, ticking. */
export function LocalClock({ timeZone = "Asia/Kolkata", label = "IST" }: { timeZone?: string; label?: string }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const time = now
    ? new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(now)
    : "--:--:--";
  return (
    <span className="font-mono tabular-nums">
      {time} <span className="text-dim">{label}</span>
    </span>
  );
}

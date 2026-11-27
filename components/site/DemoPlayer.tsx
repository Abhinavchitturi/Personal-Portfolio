"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import { demoKind } from "./demo";

function youtubeId(url: string) {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m?.[1] ?? "";
}

const fmt = (t: number) => {
  if (!isFinite(t)) return "0:00";
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};

/** Plays a project demo: a video file, YouTube/Vimeo, or a live website in a browser frame. */
export function DemoPlayer({ url, poster, title, accent }: { url: string; poster?: string; title: string; accent: string }) {
  const kind = demoKind(url);
  if (kind === "video") return <VideoPlayer src={url} poster={poster} title={title} accent={accent} />;
  if (kind === "youtube" || kind === "vimeo") {
    const src =
      kind === "youtube"
        ? `https://www.youtube-nocookie.com/embed/${youtubeId(url)}?rel=0&modestbranding=1`
        : `https://player.vimeo.com/video/${url.match(/vimeo\.com\/(\d+)/)?.[1] ?? ""}`;
    return (
      <div className="relative aspect-video overflow-hidden rounded-[28px] border border-line bg-ink-2">
        <iframe src={src} title={`${title} demo`} className="absolute inset-0 h-full w-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen loading="lazy" />
      </div>
    );
  }
  if (kind === "site") return <LiveSite url={url} title={title} accent={accent} poster={poster} />;
  return null;
}

function VideoPlayer({ src, poster, title, accent }: { src: string; poster?: string; title: string; accent: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);
  const [idle, setIdle] = useState(false);
  const idleTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const poke = () => {
    setIdle(false);
    clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => setIdle(true), 2200);
  };
  useEffect(() => () => clearTimeout(idleTimer.current), []);

  const toggle = () => {
    const v = video.current!;
    if (v.paused) {
      setStarted(true);
      v.play();
    } else v.pause();
  };

  const seek = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    if (video.current && dur) video.current.currentTime = p * dur;
  };

  const fullscreen = () => {
    const v = video.current as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
    if (document.fullscreenElement) document.exitFullscreen();
    else if (wrap.current?.requestFullscreen) wrap.current.requestFullscreen();
    else v?.webkitEnterFullscreen?.();
  };

  const showChrome = started && (!playing || !idle);

  return (
    <div
      ref={wrap}
      className={`group/player relative aspect-video overflow-hidden rounded-[28px] border border-line bg-black ${started && playing && idle ? "cursor-none" : ""}`}
      onPointerMove={poke}
      style={{ boxShadow: `0 40px 120px -40px ${accent}66` }}
    >
      <video
        ref={video}
        src={src}
        poster={poster || undefined}
        preload="metadata"
        playsInline
        muted={muted}
        className="h-full w-full object-contain"
        onClick={toggle}
        onPlay={() => { setPlaying(true); poke(); }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
        onEnded={() => setPlaying(false)}
      />

      {/* Big play button before first play */}
      <AnimatePresence>
        {!started && (
          <motion.button
            onClick={toggle}
            data-cursor="Play"
            aria-label={`Play ${title} demo`}
            className="absolute inset-0 grid place-items-center bg-gradient-to-t from-black/70 via-black/10 to-transparent"
            exit={{ opacity: 0 }}
          >
            <span className="relative grid size-24 place-items-center rounded-full bg-fg text-ink transition-transform duration-500 ease-out-expo group-hover/player:scale-110 md:size-28">
              <span className="absolute inset-0 animate-ping rounded-full bg-fg/30" />
              <svg viewBox="0 0 24 24" className="relative ml-1 size-8" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg>
            </span>
            <span className="absolute bottom-6 left-6 flex items-center gap-3 text-left">
              <span className="glass rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em]">Demo</span>
              <span className="text-sm text-fg/80">{title} · {dur ? fmt(dur) : "watch"}</span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Controls */}
      <div className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-4 pt-12 transition-opacity duration-300 md:px-6 ${showChrome ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        <div className="group/bar relative mb-3 h-4 cursor-pointer" onPointerDown={seek} role="slider" aria-label="Seek" aria-valuemin={0} aria-valuemax={Math.round(dur)} aria-valuenow={Math.round(time)} tabIndex={0}
          onKeyDown={(e) => {
            if (!video.current) return;
            if (e.key === "ArrowRight") video.current.currentTime += 5;
            if (e.key === "ArrowLeft") video.current.currentTime -= 5;
          }}>
          <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-white/20 transition-[height] group-hover/bar:h-1.5" />
          <div className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full transition-[height] group-hover/bar:h-1.5" style={{ width: `${dur ? (time / dur) * 100 : 0}%`, background: accent }} />
        </div>
        <div className="flex items-center gap-4 text-sm">
          <button onClick={toggle} aria-label={playing ? "Pause" : "Play"} className="grid size-9 place-items-center rounded-full bg-fg text-ink">
            {playing ? (
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" className="ml-0.5 size-4" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg>
            )}
          </button>
          <span className="font-mono text-xs tabular-nums text-fg/80">{fmt(time)} / {fmt(dur)}</span>
          <span className="flex-1" />
          <button onClick={() => setMuted((m) => !m)} className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg/80 hover:text-fg" aria-label={muted ? "Unmute" : "Mute"}>
            {muted ? "Sound off" : "Sound on"}
          </button>
          <button onClick={fullscreen} aria-label="Fullscreen" className="text-fg/80 hover:text-fg">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

function LiveSite({ url, title, accent, poster }: { url: string; title: string; accent: string; poster?: string }) {
  const [load, setLoad] = useState(false);
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <div className="overflow-hidden rounded-[28px] border border-line bg-ink-2" style={{ boxShadow: `0 40px 120px -40px ${accent}66` }}>
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <span className="flex gap-1.5">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto flex min-w-0 max-w-md flex-1 items-center justify-center gap-2 truncate rounded-lg bg-ink-3 px-3 py-1.5 font-mono text-xs text-mute">
          <span className="size-1.5 shrink-0 rounded-full bg-volt animate-pulse-dot" /> {host}
        </span>
        <a href={url} target="_blank" rel="noreferrer" className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-mute hover:text-fg">
          Open ↗
        </a>
      </div>
      <div className="relative aspect-[16/10] md:aspect-video" data-lenis-prevent>
        {load ? (
          <iframe src={url} title={`${title} live`} className="absolute inset-0 h-full w-full bg-white" loading="lazy" />
        ) : (
          <button
            onClick={() => setLoad(true)}
            data-cursor="Launch"
            className="group/live absolute inset-0 grid place-items-center"
            style={{ background: `radial-gradient(60% 70% at 50% 40%, ${accent}40, transparent 70%), #0c0c10` }}
          >
            {poster && (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out-expo group-hover/live:scale-[1.02]" />
                <span className="absolute inset-0 bg-ink/65 transition-colors duration-500 group-hover/live:bg-ink/50" />
              </>
            )}
            <span className="relative text-center">
              <span className="mx-auto grid size-20 place-items-center rounded-full bg-fg text-ink transition-transform duration-500 ease-out-expo group-hover/live:scale-110">
                <svg viewBox="0 0 24 24" className="ml-1 size-7" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg>
              </span>
              <span className="mt-5 block text-lg font-medium">Try it live, right here</span>
              <span className="mt-1 block text-sm text-mute">Loads {host} inside this page</span>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

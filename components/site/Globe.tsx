"use client";

import createGlobe from "cobe";
import { useEffect, useRef, useState } from "react";

export type GlobePin = { name: string; country: string; lat: number; lng: number; color: string };
export type GlobeCountry = { country: string; color: string; count: number; lat: number; lng: number };

const MIN_SCALE = 1;
const MAX_SCALE = 3.2;
const DEFAULT_THETA = 0.28;

const rgb = (hex: string): [number, number, number] => {
  const n = parseInt(hex.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Angles that turn a place to face the viewer (same convention as cobe). */
const anglesFor = (lat: number, lng: number) => ({ phi: Math.PI - ((lng * Math.PI) / 180 - Math.PI / 2), theta: (lat * Math.PI) / 180 });

/** Same maths cobe uses to place markers, so the HTML labels sit exactly on the pins. */
function project(lat: number, lng: number, phi: number, theta: number, scale: number) {
  const la = (lat * Math.PI) / 180;
  const lo = (lng * Math.PI) / 180 - Math.PI;
  const c0 = Math.cos(la);
  // cobe draws the globe at radius 0.8 and lifts markers by markerElevation (0.01)
  const R = 0.81;
  const p = [-c0 * Math.cos(lo) * R, Math.sin(la) * R, c0 * Math.sin(lo) * R];
  const ct = Math.cos(theta), st = Math.sin(theta), cp = Math.cos(phi), sp = Math.sin(phi);
  const x = cp * p[0] + sp * p[2];
  const y = sp * st * p[0] + ct * p[1] - cp * st * p[2];
  const depth = -sp * ct * p[0] + st * p[1] + cp * ct * p[2];
  return { x: (x * scale + 1) / 2, y: (-y * scale + 1) / 2, front: depth > 0.04 };
}

/** A dot-matrix 3D globe: drag to spin, pinch or use the buttons to zoom, tap a country to fly there. */
export function Globe({ pins, countries, home, homeLat, homeLng, fallback }: { pins: GlobePin[]; countries: GlobeCountry[]; home: string; homeLat: number; homeLng: number; fallback?: React.ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const labels = useRef<(HTMLSpanElement | null)[]>([]);
  const [focus, setFocus] = useState<string | null>(null);
  const focusRef = useRef<string | null>(null);
  focusRef.current = focus;
  const [zoom, setZoom] = useState(MIN_SCALE);
  const [failed, setFailed] = useState(false);
  const target = useRef({ ...anglesFor(homeLat, homeLng), theta: DEFAULT_THETA, scale: MIN_SCALE });
  const state = useRef({ ...target.current });
  const flying = useRef(false);
  const idleSpin = useRef(true);

  const flyTo = (lat: number, lng: number, scale: number) => {
    const a = anglesFor(lat, lng);
    // take the short way round
    const cur = state.current.phi;
    const turns = Math.round((cur - a.phi) / (Math.PI * 2));
    target.current = { phi: a.phi + turns * Math.PI * 2, theta: clamp(a.theta, -1.1, 1.1), scale };
    flying.current = true;
    idleSpin.current = false;
    setZoom(scale);
  };

  const zoomBy = (f: number) => {
    const s = clamp(target.current.scale * f, MIN_SCALE, MAX_SCALE);
    target.current.scale = s;
    flying.current = true;
    idleSpin.current = s === MIN_SCALE && !focus;
    setZoom(s);
  };

  const reset = () => {
    setFocus(null);
    target.current = { ...anglesFor(homeLat, homeLng), theta: DEFAULT_THETA, scale: MIN_SCALE };
    target.current.phi += Math.round((state.current.phi - target.current.phi) / (Math.PI * 2)) * Math.PI * 2;
    flying.current = true;
    idleSpin.current = true;
    setZoom(MIN_SCALE);
  };

  useEffect(() => {
    const el = canvas.current;
    const box = wrap.current;
    if (!el || !box) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let size = box.offsetWidth;

    const markersAt = (scale: number) =>
      pins.map((p) => ({
        location: [p.lat, p.lng] as [number, number],
        size: (p.country === home ? 0.022 : 0.05) / Math.pow(scale, 0.85),
        color: rgb(p.color),
      }));
    let markerScale = state.current.scale;
    let globe: ReturnType<typeof createGlobe>;
    try {
      globe = createGlobe(el, {
        devicePixelRatio: dpr,
        width: size * dpr,
        height: size * dpr,
        phi: state.current.phi,
        theta: state.current.theta,
        dark: 1,
        diffuse: 1.15,
        mapSamples: 22000,
        mapBrightness: 5.5,
        mapBaseBrightness: 0.02,
        baseColor: [0.32, 0.32, 0.36],
        markerColor: [0.83, 1, 0.23],
        glowColor: [0.16, 0.13, 0.24],
        scale: state.current.scale,
        markers: markersAt(state.current.scale),
        // one trip line per country abroad; other cities in that country are just dots
        arcs: pins
          .filter((p, i) => p.country !== home && pins.findIndex((q) => q.country === p.country) === i)
          .map((p) => ({ from: [homeLat, homeLng] as [number, number], to: [p.lat, p.lng] as [number, number], color: rgb(p.color) })),
        arcColor: [0.83, 1, 0.23],
        arcWidth: 0.6,
        arcHeight: 0.28,
        markerElevation: 0.01,
      });
    } catch {
      setFailed(true);
      return;
    }

    // dragging + pinching
    const pointers = new Map<number, { x: number; y: number }>();
    let last: { x: number; y: number } | null = null;
    let pinch0 = 0;
    let pinchScale0 = 1;
    let vel = 0;
    const down = (e: PointerEvent) => {
      el.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      last = { x: e.clientX, y: e.clientY };
      idleSpin.current = false;
      flying.current = false;
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        pinch0 = Math.hypot(a.x - b.x, a.y - b.y);
        pinchScale0 = target.current.scale;
      }
      el.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        const s = clamp((pinchScale0 * d) / (pinch0 || d), MIN_SCALE, MAX_SCALE);
        target.current.scale = s;
        state.current.scale = s;
        setZoom(s);
        return;
      }
      if (!last) return;
      const k = 2.6 / (size * state.current.scale);
      const dx = (e.clientX - last.x) * k;
      const dy = (e.clientY - last.y) * k;
      state.current.phi += dx;
      state.current.theta = clamp(state.current.theta + dy, -1.2, 1.2);
      target.current.phi = state.current.phi;
      target.current.theta = state.current.theta;
      vel = dx;
      last = { x: e.clientX, y: e.clientY };
    };
    const up = (e: PointerEvent) => {
      pointers.delete(e.pointerId);
      last = pointers.size ? [...pointers.values()][0] : null;
      if (!pointers.size) el.style.cursor = "grab";
    };
    const dbl = () => zoomByRef.current(1.6);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("dblclick", dbl);

    const ro = new ResizeObserver(() => {
      size = box.offsetWidth;
      globe.update({ width: size * dpr, height: size * dpr });
    });
    ro.observe(box);

    // abroad places get first claim on label space, then home cities
    const order = pins.map((_, i) => i).sort((a, b) => Number(pins[a].country === home) - Number(pins[b].country === home));
    let raf = 0;
    const tick = () => {
      const s = state.current;
      const t = target.current;
      if (flying.current) {
        s.phi += (t.phi - s.phi) * 0.08;
        s.theta += (t.theta - s.theta) * 0.08;
        s.scale += (t.scale - s.scale) * 0.08;
        if (Math.abs(t.phi - s.phi) + Math.abs(t.theta - s.theta) + Math.abs(t.scale - s.scale) < 0.0005) flying.current = false;
      } else if (!pointers.size) {
        if (Math.abs(vel) > 0.0001) {
          s.phi += vel;
          vel *= 0.94;
        } else if (idleSpin.current && !reduced) {
          s.phi += 0.0022;
        }
        s.theta += (t.theta - s.theta) * 0.05;
        target.current.phi = s.phi;
      }
      if (Math.abs(s.scale - markerScale) > 0.04) {
        markerScale = s.scale;
        globe.update({ phi: s.phi, theta: s.theta, scale: s.scale, markers: markersAt(s.scale) });
      } else {
        globe.update({ phi: s.phi, theta: s.theta, scale: s.scale });
      }

      // move the labels with their pins; skip any that would collide with one already shown
      const placed: { x: number; y: number }[] = [];
      const f = focusRef.current;
      order.sort((a, b) => Number(pins[b].country === f) - Number(pins[a].country === f));
      for (const i of order) {
        const p = pins[i];
        const node = labels.current[i];
        if (!node) continue;
        const pr = project(p.lat, p.lng, s.phi, s.theta, s.scale);
        const isCity = p.country === home;
        const px = pr.x * size, py = pr.y * size;
        const r = Math.hypot(pr.x - 0.5, pr.y - 0.5);
        const wanted = pr.front && r < 0.48 && (isCity ? s.scale > 2.1 : true);
        const clear = placed.every((q) => Math.abs(q.y - py) > 20 || Math.abs(q.x - px) > 110);
        const show = wanted && clear;
        if (show) placed.push({ x: px, y: py });
        node.style.transform = `translate3d(${px}px, ${py}px, 0)`;
        node.style.opacity = show ? "1" : "0";
        node.dataset.side = pr.x > 0.62 ? "left" : "right";
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("dblclick", dbl);
      globe.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const zoomByRef = useRef(zoomBy);
  zoomByRef.current = zoomBy;

  if (failed) return <>{fallback}</>;

  // one label per abroad place, plus every home city (shown once you zoom in)
  return (
    <div>
      <div ref={wrap} className="relative mx-auto aspect-square w-full max-w-[560px]">
        <div className="absolute inset-0 overflow-hidden rounded-full">
        <canvas ref={canvas} className="size-full touch-pan-y select-none" style={{ cursor: "grab", contain: "layout paint size" }} aria-label={`3D globe with ${countries.length} countries visited. Drag to spin.`} />
        </div>
        <div className="pointer-events-none absolute inset-0">
          {pins.map((p, i) => {
            const isCity = p.country === home;
            return (
              <span
                key={p.name}
                ref={(n) => {
                  labels.current[i] = n;
                }}
                className="group/l absolute left-0 top-0 opacity-0 transition-opacity duration-300 will-change-transform"
              >
                <span
                  className={`absolute whitespace-nowrap bottom-2 left-2 group-data-[side=left]/l:left-auto group-data-[side=left]/l:right-2 rounded-full border border-line-2 bg-ink/80 px-2 py-0.5 backdrop-blur-md ${isCity ? "text-[10px] text-fg/80" : "text-xs font-medium text-fg"}`}
                  style={{ boxShadow: isCity ? undefined : `0 0 14px ${p.color}55` }}
                >
                  {p.name === p.country ? p.name : isCity ? p.name : `${p.name}, ${p.country}`}
                </span>
              </span>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        <button onClick={() => zoomBy(1 / 1.5)} disabled={zoom <= MIN_SCALE + 0.01} aria-label="Zoom out" className="glass grid size-9 place-items-center rounded-full text-lg text-fg/80 transition hover:text-fg disabled:opacity-30">
          −
        </button>
        <button onClick={() => zoomBy(1.5)} disabled={zoom >= MAX_SCALE - 0.01} aria-label="Zoom in" className="glass grid size-9 place-items-center rounded-full text-lg text-fg/80 transition hover:text-fg disabled:opacity-30">
          +
        </button>
        <button onClick={reset} className="glass rounded-full px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-mute transition hover:text-fg">
          Reset
        </button>
      </div>

      <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
        {countries.map((c) => (
          <li key={c.country}>
            <button
              onClick={() => {
                setFocus(c.country);
                flyTo(c.lat, c.lng, c.country === home ? 2.9 : 2.2);
              }}
              className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition ${focus === c.country ? "border-fg/40 bg-fg/10 text-fg" : "border-line text-fg/80 hover:border-line-2 hover:text-fg"}`}
            >
              <span className="size-2 rounded-full" style={{ background: c.color, boxShadow: `0 0 10px ${c.color}` }} />
              {c.country}
              <span className="font-mono text-[11px] text-dim">{c.count}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

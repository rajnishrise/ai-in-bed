"use client";

import Link from "next/link";
import { MotifSvg, accentFor } from "./cardArt";
import { Icon } from "./Icon";
import { useProgress } from "./progress";

export type PathStop = {
  id: string;
  /** Lesson keys this stop covers; done when all are finished. Empty for review/finish nights. */
  keys: string[];
  href: string;
  n: number | string;
  title: string;
  meta: string;
  /** A shorter meta line for small tiles. */
  short?: string;
  summary?: string;
  motif: string;
  /** Extra links (a 30-day plan night with two lessons). */
  links?: { href: string; title: string; key: string }[];
};

export type PathVariant = "trail" | "rail" | "sky";

/**
 * A learning path drawn as a picture instead of a list of boxes.
 * trail: a winding constellation of illustrated stops. rail: illustrated rows on a line that fills as you go.
 * sky: a grid of small illustrated tiles, like a night-sky calendar.
 */
export function PathView({
  stops,
  variant,
  label,
  nextLabel = "up next",
  nextId,
}: {
  stops: PathStop[];
  variant: PathVariant;
  label: string;
  nextLabel?: string;
  /** Which stop is next, when the path is split over several PathViews (the 30-day plan's weeks). */
  nextId?: string | null;
}) {
  const { isDone } = useProgress();
  const done = (s: PathStop) => s.keys.length > 0 && s.keys.every(isDone);
  const next = nextId !== undefined ? stops.find((s) => s.id === nextId) : stops.find((s) => s.keys.length > 0 && !done(s));
  const state = (s: PathStop) => (done(s) ? "done" : s === next ? "next" : "");

  if (variant === "trail") return <Trail stops={stops} state={state} label={label} nextLabel={nextLabel} />;

  return (
    <ol className={`pv pv-${variant}`} aria-label={label}>
      {stops.map((s) => {
        const st = state(s);
        return (
          <li key={s.id} className={`pv-stop ${st}`} style={{ ["--art" as string]: accentFor(s.id) }}>
            <Link href={s.href} className="pv-link">
              <span className="pv-medal">
                <MotifSvg motif={s.motif} />
                <span className="pv-n" aria-hidden>
                  {st === "done" ? <Icon name="check" size={12} /> : s.n}
                </span>
              </span>
              <span className="pv-text">
                <span className="pv-meta">
                  {variant === "sky" ? (s.short ?? s.meta) : s.meta}
                  {st === "next" ? ` · ${variant === "sky" ? "next" : nextLabel}` : ""}
                  {st === "done" && variant !== "sky" ? " · finished" : ""}
                </span>
                <span className="pv-title">{s.title}</span>
                {variant === "rail" && s.summary && <span className="pv-summary">{s.summary}</span>}
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

/* ---------- Trail: a winding line through illustrated stops ---------- */

const ROW = 132; // px between stops
const SWAY = [0, 0.62, 1, 0.62, 0, -0.62, -1, -0.62]; // horizontal position, -1..1, repeating

function Trail({
  stops,
  state,
  label,
  nextLabel,
}: {
  stops: PathStop[];
  state: (s: PathStop) => string;
  label: string;
  nextLabel: string;
}) {
  const xs = stops.map((_, i) => SWAY[i % SWAY.length]);
  // Path in a 200-wide box; x maps -1..1 to 40..160. Smooth cubic curves between stops.
  const X = (v: number) => 100 + v * 60;
  const Y = (i: number) => i * ROW + 46;
  let d = `M${X(xs[0])} ${Y(0)}`;
  for (let i = 1; i < stops.length; i++) {
    const y0 = Y(i - 1);
    const y1 = Y(i);
    d += ` C${X(xs[i - 1])} ${y0 + ROW / 2} ${X(xs[i])} ${y1 - ROW / 2} ${X(xs[i])} ${y1}`;
  }
  const lastDone = stops.reduce((n, s, i) => (state(s) === "done" ? i : n), -1);
  const h = Y(stops.length - 1) + 46 + 40;
  return (
    <div className="pv-trail" style={{ height: h }}>
      <svg className="pv-line" viewBox={`0 0 200 ${h}`} preserveAspectRatio="none" aria-hidden focusable="false">
        <path d={d} className="pv-line-base" vectorEffect="non-scaling-stroke" />
        {lastDone >= 0 && (
          <path
            d={d}
            className="pv-line-done"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            strokeDasharray={`${(lastDone + 0.5) / Math.max(1, stops.length - 1)} 2`}
          />
        )}
      </svg>
      <ol aria-label={label}>
        {stops.map((s, i) => {
          const st = state(s);
          const left = xs[i] <= 0;
          return (
            <li
              key={s.id}
              className={`pv-stop ${st} ${left ? "lab-r" : "lab-l"}`}
              style={{ top: Y(i) - 38, left: `${50 + xs[i] * 30}%`, ["--art" as string]: accentFor(s.id) }}
            >
              <Link href={s.href} className="pv-link">
                <span className="pv-medal">
                  <MotifSvg motif={s.motif} />
                  <span className="pv-n" aria-hidden>
                    {st === "done" ? <Icon name="check" size={12} /> : s.n}
                  </span>
                </span>
                <span className="pv-text">
                  <span className="pv-meta">
                    {s.meta}
                    {st === "next" ? ` · ${nextLabel}` : ""}
                  </span>
                  <span className="pv-title">{s.title}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

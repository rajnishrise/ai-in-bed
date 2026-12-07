"use client";

import Link from "next/link";
import { Icon } from "./Icon";

const steps = [
  { n: "01", title: "Swipe through a lesson", text: "One idea per card, with a drawing. About ten minutes a night.", href: "/learn/beginner/what-is-ai", cta: "Try a lesson" },
  { n: "02", title: "Answer a quick check", text: "Tap an answer and see why. It comes back later so it sticks.", href: "/learn/beginner/meet-llms", cta: "Try a quick check" },
  { n: "03", title: "Play with a lab", text: "Drag a slider and watch the idea move, right in your browser.", href: "/learn/beginner/meet-llms", cta: "Try the lab" },
];

/**
 * The three steps beside the drawn phone. Tapping one jumps the phone's loop to that scene: every
 * animation in the preview shares one period and is offset by a third per scene, so setting them all
 * to the same time lines the whole loop up on the chosen scene.
 */
export function HomePreviewSteps() {
  const show = (i: number, el: HTMLElement) => {
    const root = el.closest(".hp");
    if (!root) return;
    // With reduced motion there are no animations; CSS shows the chosen scene still instead.
    root.setAttribute("data-scene", String(i + 1));
    const period = parseFloat(getComputedStyle(root).getPropertyValue("--hp-t")) * 1000 || 15000;
    for (const a of root.getAnimations({ subtree: true })) {
      // Only the loop's own keyframes; the section also has a scroll-driven entrance animation.
      if (a instanceof CSSAnimation && a.animationName.startsWith("hp-")) a.currentTime = (i * period) / 3;
    }
  };
  return (
    <ol className="hp-steps">
      {steps.map((s, i) => (
        <li key={s.n} className={`hp-step hp-s${i + 1}`}>
          <button type="button" className="hp-step-btn" onClick={(e) => show(i, e.currentTarget)} aria-label={`Show “${s.title}” in the preview`}>
            <span className="hp-n">{s.n}</span>
            <span>
              <strong>{s.title}</strong>
              <span className="muted">{s.text}</span>
            </span>
          </button>
          <Link href={s.href} className="hp-try">
            {s.cta} <Icon name="arrow" size={14} />
          </Link>
        </li>
      ))}
    </ol>
  );
}

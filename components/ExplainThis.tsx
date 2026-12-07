"use client";

import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { track } from "@vercel/analytics";
import { Icon } from "./Icon";
import { RichText } from "./RichText";

const EVENT = "aib-term-open";

/**
 * "✦ Explain this": a pre-written, plainer re-telling of a card or term with an
 * everyday example. Opens in the same slide-up sheet as glossary words.
 * No AI calls: the text is written by hand in content/explain*.ts.
 */
export function ExplainThis({ title, simple, example }: { title: string; simple: string; example?: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOther = (e: Event) => (e as CustomEvent<string>).detail !== id && setOpen(false);
    window.addEventListener(EVENT, onOther);
    return () => window.removeEventListener(EVENT, onOther);
  }, [id]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const toggle = () => {
    if (!open) {
      window.dispatchEvent(new CustomEvent(EVENT, { detail: id }));
      track("explain_open", { title });
    }
    setOpen(!open);
  };

  return (
    <>
      <button type="button" className="explain-btn" onClick={toggle} aria-expanded={open} aria-controls={id}>
        <span aria-hidden>✦</span> Explain this
      </button>
      {open &&
        createPortal(
        <span id={id} className="term-sheet explain-sheet" role="dialog" aria-label={`Simpler explanation of ${title}`}>
          <span className="term-sheet-head">
            <span className="term-sheet-kicker">✦ In plain words</span>
            <button type="button" className="icon-btn plain" onClick={() => setOpen(false)} aria-label="Close explanation">
              <Icon name="close" size={16} />
            </button>
          </span>
          <strong className="term-sheet-term">{title}</strong>
          <span className="term-sheet-def">
            <RichText text={simple} />
          </span>
          {example && (
            <span className="explain-example">
              <span className="explain-label">For example</span>
              <RichText text={example} />
            </span>
          )}
        </span>,
          document.body,
        )}
    </>
  );
}

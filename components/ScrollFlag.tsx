"use client";

import { useEffect } from "react";

/** Marks <html data-scrolled> once the page leaves the top, so the header can turn solid over the home gradient. */
export function ScrollFlag() {
  useEffect(() => {
    const d = document.documentElement;
    const on = () => {
      const s = window.scrollY > 8;
      if ((d.dataset.scrolled === "on") !== s) {
        if (s) d.dataset.scrolled = "on";
        else delete d.dataset.scrolled;
      }
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return null;
}

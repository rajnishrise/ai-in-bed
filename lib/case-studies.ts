import { getLesson } from "@/content";
import type { CaseStudy } from "@/content/case-studies";

export const CASE_PATH = "/case-studies";
export const casePath = (c: CaseStudy) => `${CASE_PATH}/${c.slug}`;

/** A case study's lessons, resolved; a missing one fails the build. */
export const caseLessons = (c: CaseStudy) =>
  c.lessons.map((k) => {
    const [lv, slug] = k.split("/");
    const found = getLesson(lv, slug);
    if (!found) throw new Error(`Case study ${c.slug} links a missing lesson: ${k}`);
    return found;
  });

/** Fails the build if a [n] marker points past the source list. */
export function checkCitations(c: CaseStudy) {
  const text = JSON.stringify(c);
  for (const m of text.matchAll(/\[(\d+)\]/g)) {
    const n = Number(m[1]);
    if (n < 1 || n > c.sources.length) throw new Error(`Case study ${c.slug} cites [${n}] but has ${c.sources.length} sources`);
  }
  for (const f of [...c.facts, ...c.timeline]) {
    if (f.src < 1 || f.src > c.sources.length) throw new Error(`Case study ${c.slug} has a bad src ${f.src}`);
  }
}

import { levels } from "@/content";
import { postText, posts } from "@/content/blog";
import { comparisons, vsLabel } from "@/content/compare";
import { everydayGuides, everydayText } from "@/content/everyday";
import { caseStudies, caseText } from "@/content/case-studies";
import { glossary } from "@/content/glossary";
import { resources } from "@/content/resources";
import { termSlug } from "@/lib/glossary";
import type { SearchItem } from "@/lib/search";

export const dynamic = "force-static";

/** A small static index the search dialog downloads the first time it opens. */
export function GET() {
  const items: SearchItem[] = [];
  for (const level of levels) {
    level.lessons.forEach((lesson, i) => {
      const body = lesson.blocks
        .map((b) => (b.kind === "p" || b.kind === "tip" ? b.text : b.kind === "card" ? `${b.title} ${b.body.join(" ")}` : ""))
        .join(" ");
      items.push({
        kind: "Lesson",
        title: lesson.title,
        href: `/learn/${level.id}/${lesson.slug}`,
        meta: `${level.name} · Lesson ${i + 1}`,
        text: lesson.summary,
        hay: `${lesson.title} ${lesson.summary} ${lesson.takeaways.join(" ")} ${body}`.toLowerCase(),
      });
    });
  }
  for (const t of glossary) {
    items.push({
      kind: "Glossary",
      title: t.term,
      href: `/glossary/${termSlug(t.term)}`,
      meta: "Glossary",
      text: t.def,
      hay: `${t.term} ${t.def}`.toLowerCase(),
    });
  }
  for (const p of posts) {
    items.push({
      kind: "Blog",
      title: p.title,
      href: `/blog/${p.slug}`,
      meta: `Blog · ${p.topic}`,
      text: p.description,
      hay: `${p.title} ${p.seoTitle} ${postText(p)}`.toLowerCase(),
    });
  }
  for (const c of comparisons) {
    items.push({
      kind: "Blog",
      title: vsLabel(c),
      href: `/compare/${c.slug}`,
      meta: "Compare",
      text: c.description,
      hay: `${c.title} ${c.answer} ${c.rows.map((r) => `${r.aspect} ${r.a} ${r.b}`).join(" ")}`.toLowerCase(),
    });
  }
  for (const g of everydayGuides) {
    items.push({
      kind: "Guide",
      title: g.title,
      href: `/everyday-ai/${g.slug}`,
      meta: `Everyday AI · ${g.topic}`,
      text: g.card,
      hay: `${g.seoTitle} ${everydayText(g)}`.toLowerCase(),
    });
  }
  for (const c of caseStudies) {
    items.push({
      kind: "Guide",
      title: c.title,
      href: `/case-studies/${c.slug}`,
      meta: `Case study · ${c.sector}`,
      text: c.card,
      hay: `${c.seoTitle} ${caseText(c)}`.toLowerCase(),
    });
  }
  for (const r of resources) {
    items.push({
      kind: "Library",
      title: r.title,
      href: r.url,
      external: true,
      meta: `${r.format} · ${r.by}`,
      text: r.blurb,
      hay: `${r.title} ${r.by} ${r.format} ${r.blurb}`.toLowerCase(),
    });
  }
  return Response.json(items);
}

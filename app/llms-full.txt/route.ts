import { sortedPosts } from "@/content/blog";
import { caseStudies, caseMarkdown } from "@/content/case-studies";
import { comparisons, compareMarkdown } from "@/content/compare";
import { everydayGuides } from "@/content/everyday";
import { glossary } from "@/content/glossary";
import { postMarkdown } from "@/lib/blog";
import { guideMarkdown } from "@/lib/everyday";
import { termExamples } from "@/content/glossary-examples";
import { SITE_DESCRIPTION, SITE_NAME, absoluteUrl } from "@/lib/site";
import { allLessonsMarkdown } from "@/lib/markdown";

export const dynamic = "force-static";

/** Every lesson, blog post, comparison, guide, case study and glossary term as one Markdown file, for AI assistants that read llms-full.txt. */
export function GET() {
  const body = [
    `# ${SITE_NAME}: the full free AI course`,
    `> ${SITE_DESCRIPTION}`,
    `Source: ${absoluteUrl("/")}. Lessons are original summaries; each links the free and open material it builds on.`,
    allLessonsMarkdown(),
    "---\n\n# Blog: common AI questions, answered",
    sortedPosts.map(postMarkdown).join("\n\n---\n\n"),
    "---\n\n# Compare: commonly confused AI ideas, side by side",
    comparisons.map((c) => compareMarkdown(c, absoluteUrl(`/compare/${c.slug}`))).join("\n\n---\n\n"),
    "---\n\n# Everyday AI: the best tools for each job",
    everydayGuides.map(guideMarkdown).join("\n\n---\n\n"),
    "---\n\n# Case studies: how real companies use AI, with sources",
    caseStudies.map((c) => caseMarkdown(c, absoluteUrl(`/case-studies/${c.slug}`))).join("\n\n---\n\n"),
    "---\n\n## AI glossary",
    [...glossary]
      .sort((a, b) => a.term.localeCompare(b.term))
      .map((t) => `**${t.term}**: ${t.def}${termExamples[t.term] ? ` Example: ${termExamples[t.term]}` : ""}`)
      .join("\n\n"),
  ].join("\n\n");
  return new Response(body + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

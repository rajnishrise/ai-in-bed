import { BlogText } from "./BlogText";

/** Case study text: [n] markers become superscript links to the numbered source. */
export function CaseText({ text, seen }: { text: string; seen: Set<string> }) {
  const parts = text.split(/(\[\d+\])/g);
  return (
    <>
      {parts.map((p, i) => {
        const m = p.match(/^\[(\d+)\]$/);
        if (m)
          return (
            <sup key={i} className="cite">
              <a href={`#source-${m[1]}`} aria-label={`Source ${m[1]}`}>
                {m[1]}
              </a>
            </sup>
          );
        return p ? <BlogText key={i} text={p} seen={seen} /> : null;
      })}
    </>
  );
}

/** Plain text for schema and Markdown: no citation markers, links as their label. */
export const casePlain = (s: string) => s.replace(/\[\d+\]/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*|\*|`/g, "");

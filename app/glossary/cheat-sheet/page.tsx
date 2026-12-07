import type { Metadata } from "next";
import Link from "next/link";
import { glossary } from "@/content/glossary";
import { starterTerms } from "@/content/glossary-examples";
import { JsonLd } from "@/components/JsonLd";
import { PrintButton } from "@/components/PrintButton";
import { termSlug } from "@/lib/glossary";
import { SITE_NAME, absoluteUrl } from "@/lib/site";
import { CONTENT_LICENSE, breadcrumbs, contentDates, publisher } from "@/lib/schema";

const title = "AI Terms Cheat Sheet: 15 Words to Learn First (Printable)";
const description = `A free, printable AI terminology cheat sheet: the 15 AI terms beginners should learn first, then all ${glossary.length} terms in plain English. Print it or save it as a PDF.`;

export const metadata: Metadata = {
  title: { absolute: `${title} · ${SITE_NAME}` },
  description,
  alternates: { canonical: "/glossary/cheat-sheet" },
  openGraph: { siteName: SITE_NAME, type: "article", locale: "en", title, description, url: "/glossary/cheat-sheet" },
};

/** The first sentence of a definition (two if the first is very short), for a compact sheet. */
const short = (def: string) => {
  const s = def.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [def];
  return (s[0].length < 40 && s[1] ? s[0] + s[1] : s[0]).trim();
};

export default function CheatSheetPage() {
  const byTerm = new Map(glossary.map((t) => [t.term, t]));
  const starters = starterTerms.map((t) => byTerm.get(t)!).filter(Boolean);
  const rest = [...glossary].filter((t) => !starterTerms.includes(t.term)).sort((a, b) => a.term.localeCompare(b.term));
  const url = absoluteUrl("/glossary/cheat-sheet");
  return (
    <div className="wrap narrow section cheat-sheet">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbs(["Glossary", "/glossary"], ["Cheat sheet", "/glossary/cheat-sheet"]),
            {
              "@type": "LearningResource",
              name: title,
              description,
              url,
              learningResourceType: "Cheat sheet",
              educationalLevel: "Beginner",
              isAccessibleForFree: true,
              license: CONTENT_LICENSE,
              dateModified: contentDates.glossary,
              author: publisher,
              publisher,
              inLanguage: "en",
            },
          ],
        }}
      />
      <p className="kicker">Glossary · Printable</p>
      <h1>AI terms cheat sheet</h1>
      <p className="lead">
        The 15 AI words to learn first, in the order that makes sense, then every other term on one page. Print it or
        save it as a PDF to keep by the bed.
      </p>
      <PrintButton />

      <h2 className="section-title" style={{ marginTop: 32 }}>
        Start here: 15 terms to learn first
      </h2>
      <ol className="cheat-list starters">
        {starters.map((t) => (
          <li key={t.term}>
            <Link href={`/glossary/${termSlug(t.term)}`}>
              <strong>{t.term}</strong>
            </Link>
            : {short(t.def)}
          </li>
        ))}
      </ol>

      <h2 className="section-title" style={{ marginTop: 32 }}>
        Every other term, A to Z
      </h2>
      <dl className="cheat-list all">
        {rest.map((t) => (
          <div key={t.term}>
            <dt>
              <Link href={`/glossary/${termSlug(t.term)}`}>{t.term}</Link>
            </dt>
            <dd>{short(t.def)}</dd>
          </div>
        ))}
      </dl>
      <p className="muted cheat-foot">
        From {SITE_NAME} ({absoluteUrl("/").replace(/^https?:\/\//, "").replace(/\/$/, "")}), free to share under CC BY
        4.0. Full definitions and examples: <Link href="/glossary">the glossary</Link>.
      </p>
    </div>
  );
}

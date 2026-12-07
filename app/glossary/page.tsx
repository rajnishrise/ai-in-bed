import type { Metadata } from "next";
import Link from "next/link";
import { glossary } from "@/content/glossary";
import { starterTerms } from "@/content/glossary-examples";
import { JsonLd } from "@/components/JsonLd";
import { PopularGuides } from "@/components/PopularGuides";
import { termSlug } from "@/lib/glossary";
import { absoluteUrl } from "@/lib/site";
import { breadcrumbs } from "@/lib/schema";


export const metadata: Metadata = {
  title: `AI Glossary: ${glossary.length} AI and Machine Learning Terms Explained Simply`,
  description: "Plain-English definitions of AI and machine learning terms, from attention and embeddings to RAG, LoRA and transformers.",
  alternates: { canonical: "/glossary" },
};

export default function GlossaryPage() {
  const sorted = [...glossary].sort((a, b) => a.term.localeCompare(b.term));
  const letters = [...new Set(sorted.map((t) => t.term[0].toUpperCase()))];
  return (
    <div className="wrap narrow section">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbs(["Glossary", "/glossary"]),
            {
          "@type": "DefinedTermSet",
          "@id": absoluteUrl("/glossary"),
          name: "AI glossary in plain English",
          url: absoluteUrl("/glossary"),
          hasDefinedTerm: sorted.map((t) => ({
            "@type": "DefinedTerm",
            name: t.term,
            description: t.def,
            url: absoluteUrl(`/glossary/${termSlug(t.term)}`),
            inDefinedTermSet: absoluteUrl("/glossary"),
          })),
            },
          ],
        }}
      />
      <p className="kicker">Glossary</p>
      <h1>Every bit of jargon, in plain English</h1>
      <p className="lead">The terms used across the lessons. Tap a term for an example and the lessons that teach it. In a lesson, tap an underlined word to see its definition.</p>
      <section className="starter-terms" aria-labelledby="starter-terms">
        <h2 id="starter-terms" className="section-title">
          New to AI? Start with these 15 terms
        </h2>
        <ol>
          {starterTerms.map((t) => (
            <li key={t}>
              <Link href={`/glossary/${termSlug(t)}`}>{t}</Link>
            </li>
          ))}
        </ol>
        <Link href="/glossary/cheat-sheet" className="text-link">
          Printable AI terms cheat sheet (save as PDF)
        </Link>
      </section>
      <nav className="alpha" aria-label="Jump to letter">
        {letters.map((l) => (
          <a key={l} href={`#letter-${l}`}>
            {l}
          </a>
        ))}
      </nav>
      <dl className="glossary">
        {sorted.map((t, i) => {
          const first = i === 0 || sorted[i - 1].term[0].toUpperCase() !== t.term[0].toUpperCase();
          return (
            <div key={t.term} className="gloss" id={termSlug(t.term)}>
              {first && <span id={`letter-${t.term[0].toUpperCase()}`} className="anchor" />}
              <dt>
                <Link href={`/glossary/${termSlug(t.term)}`}>{t.term}</Link>
              </dt>
              <dd>{t.def}</dd>
            </div>
          );
        })}
      </dl>
      <p className="muted">
        Want more? Google&apos;s{" "}
        <a href="https://developers.google.com/machine-learning/glossary" target="_blank" rel="noopener noreferrer">
          Machine Learning Glossary
        </a>{" "}
        covers hundreds of terms.
      </p>
      <div style={{ marginTop: 40 }}>
        <PopularGuides title="Learn the ideas behind the words" />
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { comparisons, vsLabel } from "@/content/compare";
import { breadcrumbs, publisher } from "@/lib/schema";
import { SITE_NAME, absoluteUrl } from "@/lib/site";

const title = "AI Concepts Compared: X vs Y, Explained Simply";
const description =
  "Commonly confused AI and machine learning ideas, side by side: supervised vs unsupervised learning, classification vs regression, overfitting vs underfitting, precision vs recall, training vs inference and more. Short answers, tables and examples.";

export const metadata: Metadata = {
  title: { absolute: `${title} · ${SITE_NAME}` },
  description,
  alternates: { canonical: "/compare" },
  openGraph: { siteName: SITE_NAME, type: "website", locale: "en", title, description, url: "/compare" },
};

export default function CompareIndex() {
  const url = absoluteUrl("/compare");
  return (
    <div className="wrap narrow section">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": `${url}#hub`,
              name: title,
              description,
              url,
              inLanguage: "en",
              publisher,
              mainEntity: {
                "@type": "ItemList",
                itemListElement: comparisons.map((c, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: vsLabel(c),
                  url: absoluteUrl(`/compare/${c.slug}`),
                })),
              },
            },
            breadcrumbs(["Compare", "/compare"]),
          ],
        }}
      />
      <p className="kicker">Compare</p>
      <h1>AI ideas, side by side</h1>
      <p className="lead">
        Pairs of AI terms people often mix up, each with a short answer, a comparison table, when to use which, and a
        real-world example.
      </p>
      <p>
        Many AI words come in pairs that sound alike but mean different things, and mixing them up makes the rest of a
        course harder to follow. Each comparison below starts with the one-paragraph answer shown here. Open it for a
        side-by-side table, a list of when to use each, a worked example and links to the free lessons that teach both
        ideas properly.
      </p>
      <div style={{ marginTop: 28 }}>
        {comparisons.map((c) => (
          <section key={c.slug} className="compare-hub-item">
            <h2 className="section-title" style={{ marginTop: 28 }}>
              <Link href={`/compare/${c.slug}`}>{vsLabel(c)}</Link>
            </h2>
            <p>{c.answer}</p>
            <p>
              <Link href={`/compare/${c.slug}`} className="text-link">
                Full comparison <Icon name="arrow" size={15} />
              </Link>
            </p>
          </section>
        ))}
      </div>
      <p className="muted" style={{ marginTop: 28 }}>
        Looking for one term? Try the <Link href="/glossary">AI glossary</Link>.
      </p>
    </div>
  );
}

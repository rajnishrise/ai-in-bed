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
      <ul className="link-list" style={{ marginTop: 28 }}>
        {comparisons.map((c) => (
          <li key={c.slug}>
            <Link href={`/compare/${c.slug}`}>
              <span>
                {vsLabel(c)}
              </span>
              <Icon name="arrow" size={15} />
            </Link>
          </li>
        ))}
      </ul>
      <p className="muted" style={{ marginTop: 28 }}>
        Looking for one term? Try the <Link href="/glossary">AI glossary</Link>.
      </p>
    </div>
  );
}

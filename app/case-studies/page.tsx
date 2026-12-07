import type { Metadata } from "next";
import Link from "next/link";
import { ArtThumb } from "@/components/cardArt";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { caseMinutes, caseStudies } from "@/content/case-studies";
import { CASE_PATH, casePath } from "@/lib/case-studies";
import { publisher } from "@/lib/schema";
import { SITE_NAME, absoluteUrl } from "@/lib/site";

const title = "How Real Companies Use AI: Short Case Studies With Sources";
const description =
  "Five-minute case studies on how Netflix, Formula 1, Spotify, Google Maps, Duolingo, an NHS eye hospital, Waymo and Amazon use AI, with every claim linked to a source.";

export const metadata: Metadata = {
  title: { absolute: `${title} · ${SITE_NAME}` },
  description,
  alternates: { canonical: CASE_PATH },
  openGraph: { siteName: SITE_NAME, type: "website", locale: "en", title, description, url: CASE_PATH },
};

export default function CaseStudiesIndex() {
  const url = absoluteUrl(CASE_PATH);
  return (
    <div className="wrap section everyday-hub">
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
                name: "AI case studies",
                itemListElement: caseStudies.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.title, url: absoluteUrl(casePath(c)) })),
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: SITE_NAME, item: absoluteUrl("/") },
                { "@type": "ListItem", position: 2, name: "Case studies", item: url },
              ],
            },
          ],
        }}
      />
      <div className="narrow-head">
        <p className="kicker">Case studies</p>
        <h1>How real companies use AI</h1>
        <p className="lead">
          Short reads on the AI behind things you already use, from the poster Netflix shows you to the predictions on an
          F1 broadcast. Each one links every claim to a source, and to the free lessons that explain the idea.
        </p>
      </div>

      <ul className="everyday-grid">
        {caseStudies.map((c) => (
          <li key={c.slug}>
            <Link href={casePath(c)} className="blog-card everyday-card">
              <ArtThumb motif={c.motifs[0]} seedKey={`case/${c.slug}`} />
              <p className="pick-for">
                {c.sector} · {caseMinutes(c)} min
              </p>
              <h2>{c.title}</h2>
              <p className="muted">{c.card}</p>
              <p className="everyday-counts">
                <strong>{c.facts[0].value}</strong> {c.facts[0].label}
              </p>
              <span className="text-link">
                Read the case study <Icon name="arrow" size={15} />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="narrow-head">
        <p className="muted small" style={{ marginTop: 36 }}>
          Want to use AI for your own work? See the <Link href="/everyday-ai">Everyday AI guides</Link>. Want to see a
          model work, live? Try the <Link href="/demos/digit-reader">digit reader demo</Link>.
        </p>
      </div>
    </div>
  );
}

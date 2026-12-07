import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { CaseText, casePlain } from "@/components/CaseText";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { ReadingBar } from "@/components/ReadingBar";
import { HeroArt } from "@/components/cardArt";
import { caseMinutes, caseStudies, caseText, getCaseStudy } from "@/content/case-studies";
import { CASE_PATH, caseLessons, casePath, checkCitations } from "@/lib/case-studies";
import { publisher } from "@/lib/schema";
import { SITE_NAME, absoluteUrl, suggestEditUrl } from "@/lib/site";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const c = getCaseStudy((await params).slug);
  if (!c) return {};
  const path = casePath(c);
  return {
    title: { absolute: `${c.seoTitle} · ${SITE_NAME}` },
    description: c.description,
    alternates: { canonical: path },
    openGraph: {
      siteName: SITE_NAME,
      type: "article",
      locale: "en",
      title: c.seoTitle,
      description: c.description,
      url: path,
      publishedTime: c.published,
      modifiedTime: c.updated ?? c.published,
      section: "Case studies",
    },
    twitter: { card: "summary_large_image", title: c.seoTitle, description: c.description },
  };
}

const fmt = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const c = getCaseStudy((await params).slug);
  if (!c) notFound();
  checkCitations(c);
  const path = casePath(c);
  const url = absoluteUrl(path);
  const modified = c.updated ?? c.published;
  const minutes = caseMinutes(c);
  const lessons = caseLessons(c);
  const others = caseStudies.filter((o) => o.slug !== c.slug);
  const seen = new Set<string>();
  const t = (s: string) => <CaseText text={s} seen={seen} />;

  return (
    <article className="wrap narrow section blog-post case-study">
      <ReadingBar />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              "@id": `${url}#article`,
              headline: c.seoTitle,
              name: c.title,
              description: c.description,
              abstract: casePlain(c.answer),
              url,
              mainEntityOfPage: url,
              image: `${url}/opengraph-image`,
              datePublished: c.published,
              dateModified: modified,
              author: publisher,
              publisher,
              inLanguage: "en",
              isAccessibleForFree: true,
              articleSection: "Case studies",
              about: { "@type": "Organization", name: c.company },
              timeRequired: `PT${minutes}M`,
              wordCount: caseText(c).split(/\s+/).length,
              citation: c.sources.map((s) => ({ "@type": "CreativeWork", name: s.title, url: s.url, author: s.by })),
              speakable: { "@type": "SpeakableSpecification", cssSelector: [".term-answer"] },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: SITE_NAME, item: absoluteUrl("/") },
                { "@type": "ListItem", position: 2, name: "Case studies", item: absoluteUrl(CASE_PATH) },
                { "@type": "ListItem", position: 3, name: c.title, item: url },
              ],
            },
          ],
        }}
      />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href={CASE_PATH}>Case studies</Link>
        <span aria-hidden> / </span>
        <span>{c.company}</span>
      </nav>
      <header className="lesson-head">
        <p className="kicker">Case study · {c.sector}</p>
        <h1>{c.title}</h1>
        <p className="lead">{c.description.replace(/ With sources\.$/, "")}</p>
        <p className="lesson-meta">
          Updated <time dateTime={modified}>{fmt(modified)}</time>
          <span aria-hidden>·</span> {minutes} min read
          <span aria-hidden>·</span> {c.sources.length} {c.sources.length === 1 ? "source" : "sources"}
        </p>
      </header>

      <ul className="case-facts" aria-label="Key numbers">
        {c.facts.map((f) => (
          <li key={f.label}>
            <strong>{f.value}</strong>
            <span>
              {f.label}
              <sup className="cite">
                <a href={`#source-${f.src}`} aria-label={`Source ${f.src}`}>
                  {f.src}
                </a>
              </sup>
            </span>
          </li>
        ))}
      </ul>

      <section className="term-box" aria-label="Short answer">
        <p className="term-label">In 30 seconds</p>
        <p className="term-answer">{t(c.answer)}</p>
      </section>

      <section className="blog-section">
        <h2 id="problem">The problem</h2>
        {c.problem.map((p) => (
          <p key={p}>{t(p)}</p>
        ))}
      </section>

      <HeroArt motifs={c.motifs} seedKey={`case/${c.slug}`} alt={c.alt} />

      <section className="blog-section">
        <h2 id="what-the-ai-does">What the AI does</h2>
        <ol className="case-systems">
          {c.systems.map((s, i) => (
            <li key={s.name}>
              <span className="case-n" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{s.name}</h3>
                <p>{t(s.text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <AdSlot placement="inContent" />

      <section className="blog-section">
        <h2 id="timeline">Timeline</h2>
        <ol className="case-timeline">
          {c.timeline.map((e) => (
            <li key={e.when + e.text}>
              <strong>{e.when}</strong>
              <p>{t(e.text)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="blog-section">
        <h2 id="results">What it changed</h2>
        <ul className="lesson-ul">
          {c.results.map((s) => (
            <li key={s}>{t(s)}</li>
          ))}
        </ul>
      </section>

      <section className="blog-section">
        <h2 id="limits">Worth knowing</h2>
        <aside className="tip watch-out">
          <Icon name="moon" size={18} />
          <ul>
            {c.limits.map((s) => (
              <li key={s}>{t(s)}</li>
            ))}
          </ul>
        </aside>
      </section>

      <h2 className="section-title" style={{ marginTop: 44 }}>
        Learn the ideas behind it, free
      </h2>
      <ul className="link-list">
        {lessons.map(({ level, lesson }) => (
          <li key={`${level.id}/${lesson.slug}`}>
            <Link href={`/learn/${level.id}/${lesson.slug}`}>
              <span>{lesson.title}</span>
              <span className="muted">
                {level.name} · {lesson.minutes} min
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <section className="blog-section case-sources">
        <h2 id="sources">Sources</h2>
        <ol>
          {c.sources.map((s, i) => (
            <li key={s.url} id={`source-${i + 1}`}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {s.title}
              </a>
              <span className="muted">
                {" "}
                · {s.by} · {s.date}
              </span>
            </li>
          ))}
        </ol>
        <p className="muted small">
          We only state what these sources say, and checked them on {fmt(modified)}. Spot something out of date?{" "}
          <a href={suggestEditUrl(c.title, path, "Case studies")} target="_blank" rel="noopener noreferrer">
            Suggest an edit
          </a>
          .
        </p>
      </section>

      <AdSlot placement="endOfPage" />

      <h2 className="section-title" style={{ marginTop: 44 }}>
        More case studies
      </h2>
      <ul className="link-list">
        {others.map((o) => (
          <li key={o.slug}>
            <Link href={casePath(o)}>
              <span>{o.title}</span>
              <span className="muted">{o.sector}</span>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}

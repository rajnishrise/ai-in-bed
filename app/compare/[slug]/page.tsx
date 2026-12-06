import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { Faq } from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PopularGuides } from "@/components/PopularGuides";
import { Graphic } from "@/components/graphics";
import { getLesson } from "@/content";
import { comparisons, getComparison, vsLabel } from "@/content/compare";
import { getTerm, termSlug } from "@/lib/glossary";
import { breadcrumbs, publisher } from "@/lib/schema";
import { SITE_NAME, absoluteUrl, suggestEditUrl } from "@/lib/site";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return comparisons.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const c = getComparison((await params).slug);
  if (!c) return {};
  const path = `/compare/${c.slug}`;
  return {
    title: { absolute: `${c.seoTitle} · ${SITE_NAME}` },
    description: c.description,
    alternates: { canonical: path },
    openGraph: { siteName: SITE_NAME, type: "article", locale: "en", title: c.seoTitle, description: c.description, url: path },
  };
}

const fmt = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function ComparePage({ params }: { params: Promise<Params> }) {
  const c = getComparison((await params).slug);
  if (!c) notFound();
  const path = `/compare/${c.slug}`;
  const url = absoluteUrl(path);
  const modified = c.updated ?? c.published;
  const terms = c.terms.map((t) => {
    const found = getTerm(termSlug(t));
    if (!found) throw new Error(`Comparison ${c.slug} names a missing glossary term: ${t}`);
    return found;
  });
  const lessons = c.lessons.map((k) => {
    const [lv, slug] = k.split("/");
    const found = getLesson(lv, slug);
    if (!found) throw new Error(`Comparison ${c.slug} links a missing lesson: ${k}`);
    return found;
  });
  const others = comparisons.filter((o) => o !== c);

  return (
    <article className="wrap narrow section">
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
              abstract: c.answer,
              url,
              mainEntityOfPage: url,
              datePublished: c.published,
              dateModified: modified,
              author: publisher,
              publisher,
              inLanguage: "en",
              isAccessibleForFree: true,
              about: terms.slice(0, 2).map((t) => ({ "@type": "DefinedTerm", name: t.term, url: absoluteUrl(`/glossary/${termSlug(t.term)}`) })),
              speakable: { "@type": "SpeakableSpecification", cssSelector: [".term-answer"] },
            },
            breadcrumbs(["Compare", "/compare"], [vsLabel(c), path]),
          ],
        }}
      />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/compare">Compare</Link>
        <span aria-hidden> / </span>
        <span aria-current="page">
          {vsLabel(c)}
        </span>
      </nav>
      <header className="lesson-head">
        <p className="kicker">Side by side</p>
        <h1>{c.title}</h1>
        <p className="lesson-meta">
          By the <Link href="/about#editorial">{SITE_NAME} team</Link> <span aria-hidden>·</span> Reviewed{" "}
          <time dateTime={modified}>{fmt(modified)}</time>
        </p>
      </header>

      <section className="term-box" aria-label="Short answer">
        <p className="term-label">Short answer</p>
        <p className="term-answer">{c.answer}</p>
      </section>

      <h2 className="section-title" style={{ marginTop: 40 }}>
        At a glance
      </h2>
      <div className="table-scroll">
        <table className="compare compare-pair">
          <thead>
            <tr>
              <th scope="col">Aspect</th>
              <th scope="col">{c.a}</th>
              <th scope="col">{c.b}</th>
            </tr>
          </thead>
          <tbody>
            {c.rows.map((r) => (
              <tr key={r.aspect}>
                <th scope="row">{r.aspect}</th>
                <td>{r.a}</td>
                <td>{r.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {c.graphic && (
        <figure className="figure blog-figure">
          <Graphic id={c.graphic.id} />
          <figcaption>{c.graphic.caption}</figcaption>
        </figure>
      )}

      <AdSlot placement="inContent" />

      <h2 className="section-title" style={{ marginTop: 40 }}>
        When to use each
      </h2>
      <div className="compare-when">
        <section className="term-box term-box-soft">
          <p className="term-label">{c.a}</p>
          <ul className="lesson-ul">
            {c.whenA.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </section>
        <section className="term-box term-box-soft">
          <p className="term-label">{c.b}</p>
          <ul className="lesson-ul">
            {c.whenB.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="term-box" aria-label="Example" style={{ marginTop: 24 }}>
        <p className="term-label">For example</p>
        <p className="term-example">{c.example}</p>
      </section>

      <h2 className="section-title" style={{ marginTop: 40 }}>
        Learn both in free lessons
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

      <section className="lesson-terms">
        <p className="term-label">Terms on this page</p>
        <ul className="term-chips">
          {terms.map((t) => (
            <li key={t.term}>
              <Link href={`/glossary/${termSlug(t.term)}`} className="pill">
                {t.term}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <h2 className="section-title" style={{ marginTop: 40 }}>
        Questions
      </h2>
      <Faq faqs={c.faqs} />

      <AdSlot placement="endOfPage" />

      <h2 className="section-title" style={{ marginTop: 44 }}>
        More comparisons
      </h2>
      <ul className="link-list">
        {others.slice(0, 5).map((o) => (
          <li key={o.slug}>
            <Link href={`/compare/${o.slug}`}>
              <span>
                {vsLabel(o)}
              </span>
              <Icon name="arrow" size={15} />
            </Link>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: 44 }}>
        <PopularGuides title="Start learning AI, free" limit={5} />
      </div>

      <p className="suggest-edit">
        <a href={suggestEditUrl(c.title, path, "Compare")} target="_blank" rel="noopener noreferrer">
          <Icon name="edit" size={15} /> Spotted a mistake? Suggest an edit
        </a>
      </p>
    </article>
  );
}

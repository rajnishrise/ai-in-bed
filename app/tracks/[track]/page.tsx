import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { SaveOffline } from "@/components/Offline";
import { TrackPath } from "@/components/TrackPath";
import { lessonMotif } from "@/lib/lessonMotif";
import { getTrack, trackLessons, tracks } from "@/content/tracks";
import { Faq } from "@/components/Faq";
import { pageSeo } from "@/content/seo";
import { breadcrumbs, courseDetails } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

type Params = { track: string };

export function generateStaticParams() {
  return tracks.map((t) => ({ track: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const t = getTrack((await params).track);
  if (!t) return {};
  const seo = pageSeo[`/tracks/${t.id}`];
  return {
    title: seo?.title ?? `${t.name}: a free AI learning path`,
    description: seo?.description ?? `${t.tagline} ${t.description}`,
    alternates: { canonical: `/tracks/${t.id}` },
  };
}

export default async function TrackPage({ params }: { params: Promise<Params> }) {
  const t = getTrack((await params).track);
  if (!t) notFound();
  const steps = trackLessons(t);
  const seo = pageSeo[`/tracks/${t.id}`];
  return (
    <div className="wrap narrow section">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbs(["Tracks", "/tracks"], [t.name, `/tracks/${t.id}`]),
            {
          "@type": "Course",
          name: `${t.name} (AI in Bed track)`,
          description: t.description,
          url: absoluteUrl(`/tracks/${t.id}`),
          ...courseDetails(steps.reduce((n, s) => n + s.lesson.minutes, 0)),
          hasPart: steps.map((s) => ({ "@type": "LearningResource", name: s.lesson.title, url: absoluteUrl(s.href) })),
            },
          ],
        }}
      />
      <nav className="level-switch" aria-label="Tracks">
        {tracks.map((x) => (
          <Link key={x.id} href={`/tracks/${x.id}`} className={`pill ${x.id === t.id ? "active" : ""}`} aria-current={x.id === t.id ? "page" : undefined}>
            {x.name}
          </Link>
        ))}
      </nav>
      <p className="kicker">Track · {t.forWho}</p>
      <h1>{t.name}</h1>
      <p className="level-tag" style={{ color: "var(--gold)" }}>
        {t.tagline}
      </p>
      <p className="muted">{seo?.answer ?? t.description}</p>
      <TrackPath
        trackId={t.id}
        steps={steps.map((s) => ({
          key: s.key,
          href: s.href,
          title: s.lesson.title,
          summary: s.lesson.summary,
          levelName: s.level.name,
          minutes: s.lesson.minutes,
          motif: lessonMotif(s.level.id, s.lesson),
        }))}
      />
      <SaveOffline id={`track-${t.id}`} label="this track" urls={[`/tracks/${t.id}`, ...steps.map((s) => s.href)]} />
      {seo && (
        <>
          <h2 className="section-title" style={{ marginTop: 48 }}>
            Questions
          </h2>
          <Faq faqs={seo.faqs} />
        </>
      )}
    </div>
  );
}

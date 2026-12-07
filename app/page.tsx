import type { Metadata } from "next";
import Link from "next/link";
import { plan } from "@/content/plan";
import { sortedPosts } from "@/content/blog";
import { everydayGuides } from "@/content/everyday";
import { caseStudies } from "@/content/case-studies";
import { lessonRefs, levels, totalGraphics, totalLessons, totalQuizzes } from "@/content";
import { resources } from "@/content/resources";
import { Icon, type IconName } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { LevelMeter } from "@/components/LevelMeter";
import { HeroMoon } from "@/components/HeroMoon";
import { HomePreview } from "@/components/HomePreview";
import { MoonPhase } from "@/components/MoonPhase";
import { Tonight } from "@/components/Tonight";
import { TrackGrid } from "@/components/TrackGrid";
import { tracks } from "@/content/tracks";
import { Faq } from "@/components/Faq";
import { PopularGuides } from "@/components/PopularGuides";
import { homeFaqs } from "@/content/faq";
import { courseDetails } from "@/lib/schema";
import { HOME_TITLE, SITE_DESCRIPTION, SITE_NAME, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  alternates: { canonical: "/" },
  openGraph: { siteName: SITE_NAME, type: "website", locale: "en", title: HOME_TITLE, description: SITE_DESCRIPTION, url: "/" },
};

const how: { icon: IconName; title: string; text: string }[] = [
  { icon: "layers", title: "Ten minutes, one idea", text: "Each lesson is a short stack of cards you can finish before you fall asleep." },
  { icon: "picture", title: "See it, play with it", text: "Drawn and interactive explainers you can poke at until the idea clicks." },
  { icon: "repeat", title: "Remember it for good", text: "Quick checks come back on a spaced schedule, right before you would forget." },
  { icon: "book", title: "Go deeper, for free", text: "Each lesson links to the open courses, books and papers it builds on." },
];

const builtOn = ["3Blue1Brown", "fast.ai", "Stanford", "Hugging Face", "Google", "MIT", "Karpathy", "Distill"];

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ItemList",
              name: "Free AI course levels",
              itemListElement: levels.map((l, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: {
                  "@type": "Course",
                  name: `${l.name} AI course`,
                  description: l.description,
                  url: absoluteUrl(`/level/${l.id}`),
                  educationalLevel: l.name,
                  ...courseDetails(l.lessons.reduce((n, s) => n + s.minutes, 0)),
                },
              })),
            },
          ],
        }}
      />
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="kicker">Free AI course · Open-source · Made for phones</p>
            <h1>
              Understand AI, <em>one quiet night</em> at a time.
            </h1>
            <p className="lead">
              Learn AI for free in calm, ten-minute lessons, one a night, from first ideas to how ChatGPT-style models work. Clear
              pictures, quick checks that stick, and the best free AI courses on the web when you want more.
            </p>
            <div className="hero-cta">
              <Link href="/learn/beginner/what-is-ai" className="btn btn-primary">
                Start learning <Icon name="arrow" size={18} />
              </Link>
              <Link href="#levels" className="btn btn-ghost">
                Browse levels
              </Link>
            </div>
          </div>
          <HeroMoon />
        </div>
        <div className="wrap">
          <ul className="stats">
            <li>
              <strong>{totalLessons}</strong> lessons
            </li>
            <li>
              <strong>{totalQuizzes}</strong> quick checks
            </li>
            <li>
              <strong>{totalGraphics}</strong> explainers
            </li>
            <li>
              <strong>{resources.length}</strong> free sources
            </li>
          </ul>
        </div>
      </section>

      <HomePreview />

      <div className="wrap section">
        <Tonight lessons={lessonRefs} tracks={tracks.map(({ id, name, steps }) => ({ id, name, steps }))} />
      </div>

      <section id="levels" className="wrap section">
        <p className="kicker">Three levels, beginner to advanced</p>
        <h2 className="section-title">From first light to full moon</h2>
        <div className="level-grid">
          {levels.map((level) => (
            <Link key={level.id} href={`/level/${level.id}`} className={`level-card level-${level.id}`}>
              <MoonPhase level={level.id} />
              <span className="level-name">{level.name}</span>
              <span className="level-tag">{level.tagline}</span>
              <span className="level-desc">{level.description}</span>
              <span className="level-foot">
                {level.lessons.length} lessons · about {level.lessons.reduce((n, l) => n + l.minutes, 0)} min
              </span>
              <LevelMeter levelId={level.id} slugs={level.lessons.map((l) => l.slug)} />
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap section" aria-labelledby="first-week">
        <p className="kicker">Start tonight · 10 minutes a night</p>
        <h2 id="first-week" className="section-title">
          Your first week, one night at a time
        </h2>
        <ol className="first-week">
          {plan.slice(0, 7).map((d) => (
            <li key={d.day}>
              <span className="fw-night">Night {d.day}</span>
              {d.kind === "lessons" ? (
                <span className="fw-what">
                  {d.lessons.map((l, i) => (
                    <span key={l.key}>
                      {i > 0 && " + "}
                      <Link href={l.href}>{l.title}</Link>
                    </span>
                  ))}
                </span>
              ) : (
                <span className="fw-what">
                  <Link href={d.href}>{d.title}</Link>
                </span>
              )}
              <span className="fw-min muted">{d.minutes} min</span>
            </li>
          ))}
        </ol>
        <Link href="/learn-ai-in-30-days" className="text-link" style={{ marginTop: 14, display: "inline-flex" }}>
          Keep going: the free 30-night plan <Icon name="arrow" size={16} />
        </Link>
      </section>

      <section className="wrap section">
        <p className="kicker">Tracks</p>
        <h2 className="section-title">Or follow a path for your goal</h2>
        <TrackGrid />
        <Link href="/learn-ai-in-30-days" className="text-link" style={{ marginTop: 18, display: "inline-flex" }}>
          Or learn everything in 30 nights with the free plan <Icon name="arrow" size={16} />
        </Link>
      </section>

      <section className="wrap section">
        <p className="kicker">How it works</p>
        <h2 className="section-title">Learning that fits in bed</h2>
        <ol className="how-grid">
          {how.map((h, i) => (
            <li key={h.title} className="how">
              <span className="how-top">
                <Icon name={h.icon} size={22} />
                <span className="how-n">{String(i + 1).padStart(2, "0")}</span>
              </span>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap section">
        <div className="built-on">
          <p className="kicker">Built on the best free material</p>
          <p className="built-names">
            {builtOn.map((n, i) => (
              <span key={n}>
                {n}
                {i < builtOn.length - 1 && <span className="sep" aria-hidden> · </span>}
              </span>
            ))}
          </p>
          <Link href="/free-ai-courses" className="text-link">
            The best free AI courses, compared <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>

      <section className="wrap section">
        <p className="kicker">Everyday AI</p>
        <h2 className="section-title">Use AI for everyday work</h2>
        <ul className="link-list home-blog">
          {everydayGuides.slice(0, 6).map((g) => (
            <li key={g.slug}>
              <Link href={`/everyday-ai/${g.slug}`}>
                <span>{g.title}</span>
                <span className="muted">{g.topic}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/everyday-ai" className="text-link" style={{ marginTop: 18, display: "inline-flex" }}>
          All {everydayGuides.length} guides, with free and open-source tools <Icon name="arrow" size={16} />
        </Link>
      </section>

      <section className="wrap section">
        <p className="kicker">Case studies</p>
        <h2 className="section-title">How real companies use AI</h2>
        <ul className="link-list home-blog">
          {caseStudies.slice(0, 4).map((c) => (
            <li key={c.slug}>
              <Link href={`/case-studies/${c.slug}`}>
                <span>{c.title}</span>
                <span className="muted">{c.sector}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/case-studies" className="text-link" style={{ marginTop: 18, display: "inline-flex" }}>
          All {caseStudies.length} case studies, with sources <Icon name="arrow" size={16} />
        </Link>
      </section>

      <section className="wrap section">
        <p className="kicker">From the blog</p>
        <h2 className="section-title">Common AI questions, answered simply</h2>
        <ul className="link-list home-blog">
          {sortedPosts.slice(0, 4).map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`}>
                <span>{p.title}</span>
                <span className="muted">{p.topic}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/blog" className="text-link" style={{ marginTop: 18, display: "inline-flex" }}>
          All {sortedPosts.length} posts <Icon name="arrow" size={16} />
        </Link>
      </section>

      <section className="wrap section">
        <p className="kicker">Most read</p>
        <PopularGuides title="Popular lessons and guides" />
      </section>

      <section className="wrap section">
        <p className="kicker">Questions</p>
        <h2 className="section-title">About this free AI course</h2>
        <Faq faqs={homeFaqs} />
      </section>
    </>
  );
}

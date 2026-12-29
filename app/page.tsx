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
import { HeroScene } from "@/components/HeroScene";
import { HomePreview } from "@/components/HomePreview";
import { MoonPhase } from "@/components/MoonPhase";
import { Tonight } from "@/components/Tonight";
import { TrackGrid } from "@/components/TrackGrid";
import { tracks } from "@/content/tracks";
import { Faq } from "@/components/Faq";
import { ArtTiles } from "@/components/ArtTiles";
import { MotifSvg } from "@/components/cardArt";
import { pickMotif } from "@/components/cardArt/pick";
import { PathView, type PathStop } from "@/components/PathView";
import { blogVisuals, everydayVisuals } from "@/content/visuals";
import { motifForKey } from "@/lib/lessonMotif";
import { PopularGuides } from "@/components/PopularGuides";
import { homeFaqs } from "@/content/faq";
import { courseDetails } from "@/lib/schema";
import { HOME_TITLE, SITE_DESCRIPTION, SITE_NAME, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  alternates: { canonical: "/" },
  openGraph: { siteName: SITE_NAME, type: "website", locale: "en", title: HOME_TITLE, description: SITE_DESCRIPTION, url: "/" },
};

const how: { icon: IconName; motif: string; title: string; text: string }[] = [
  { icon: "layers", motif: "stack", title: "Ten minutes, one idea", text: "Each lesson is a short stack of cards you can finish before you fall asleep." },
  { icon: "picture", motif: "picture", title: "See it, play with it", text: "Drawn and interactive explainers you can poke at until the idea clicks." },
  { icon: "repeat", motif: "loop", title: "Remember it for good", text: "Quick checks come back on a spaced schedule, right before you would forget." },
  { icon: "book", motif: "books", title: "Go deeper, for free", text: "Each lesson links to the open courses, books and papers it builds on." },
];

const builtOn = ["3Blue1Brown", "fast.ai", "Stanford", "Hugging Face", "Google", "MIT", "Karpathy", "Distill"];

const firstWeek: PathStop[] = plan.slice(0, 7).map((d) => ({
  id: `night-${d.day}`,
  keys: d.kind === "lessons" ? d.lessons.map((l) => l.key) : [],
  href: d.kind === "lessons" ? d.lessons[0].href : d.href,
  n: d.day,
  title: d.kind === "lessons" ? d.lessons.map((l) => l.title).join(" + ") : d.title,
  meta: `Night ${d.day} · ${d.minutes} min`,
  short: `Night ${d.day} · ${d.minutes} min`,
  motif: d.kind === "lessons" ? motifForKey(d.lessons[0].key) : d.kind === "review" ? "loop" : "flag",
}));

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
          <HeroScene />
        </div>
        <div className="wrap">
          <ul className="stats">
            <li>
              <MotifSvg motif="layers" className="ca-motif stat-art" />
              <strong>{totalLessons}</strong> lessons
            </li>
            <li>
              <MotifSvg motif="target" className="ca-motif stat-art" />
              <strong>{totalQuizzes}</strong> quick checks
            </li>
            <li>
              <MotifSvg motif="picture" className="ca-motif stat-art" />
              <strong>{totalGraphics}</strong> explainers
            </li>
            <li>
              <MotifSvg motif="books" className="ca-motif stat-art" />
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
        <div className="home-week"><PathView variant="sky" stops={firstWeek} label="Your first seven nights" nextLabel="tonight" /></div>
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
              <span className="how-art" aria-hidden>
                <MotifSvg motif={h.motif} />
              </span>
              <span className="how-top">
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
        <ArtTiles
          items={everydayGuides.slice(0, 4).map((x) => ({ href: `/everyday-ai/${x.slug}`, title: x.title, tag: x.topic, motif: everydayVisuals[x.slug]?.motifs[0] ?? "bulb", seed: `everyday/${x.slug}` }))}
        />
        <Link href="/everyday-ai" className="text-link" style={{ marginTop: 18, display: "inline-flex" }}>
          All {everydayGuides.length} guides, with free and open-source tools <Icon name="arrow" size={16} />
        </Link>
      </section>

      <section className="wrap section">
        <p className="kicker">Case studies</p>
        <h2 className="section-title">How real companies use AI</h2>
        <ArtTiles
          items={caseStudies.slice(0, 4).map((x) => ({ href: `/case-studies/${x.slug}`, title: x.title, tag: x.sector, motif: x.motifs[0], seed: `case/${x.slug}` }))}
        />
        <Link href="/case-studies" className="text-link" style={{ marginTop: 18, display: "inline-flex" }}>
          All {caseStudies.length} case studies, with sources <Icon name="arrow" size={16} />
        </Link>
      </section>

      <section className="wrap section">
        <p className="kicker">From the blog</p>
        <h2 className="section-title">Common AI questions, answered simply</h2>
        <ArtTiles
          items={sortedPosts.slice(0, 4).map((x) => ({ href: `/blog/${x.slug}`, title: x.title, tag: x.topic, motif: blogVisuals[x.slug]?.motifs[0] ?? pickMotif(x.title), seed: `blog/${x.slug}` }))}
        />
        <Link href="/blog" className="text-link" style={{ marginTop: 18, display: "inline-flex" }}>
          All {sortedPosts.length} posts <Icon name="arrow" size={16} />
        </Link>
      </section>

      <section className="wrap section">
        <p className="kicker">Most read</p>
        <PopularGuides title="Popular lessons and guides" pictures limit={12} />
      </section>

      <section className="wrap section">
        <p className="kicker">Questions</p>
        <h2 className="section-title">About this free AI course</h2>
        <Faq faqs={homeFaqs} />
      </section>
    </>
  );
}

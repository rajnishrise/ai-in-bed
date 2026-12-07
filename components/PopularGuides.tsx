import Link from "next/link";
import { popularGuides } from "@/content/seo";
import { blogVisuals, everydayVisuals } from "@/content/visuals";
import { pickMotif } from "./cardArt/pick";
import { motifForKey } from "@/lib/lessonMotif";
import { ArtTiles } from "./ArtTiles";

/** A drawing for a link: the lesson's own, the post's or guide's hero, else a guess from the title. */
function motifFor(href: string, title: string): string {
  const [, section, a, b] = href.split("/");
  if (section === "learn" && a && b) return motifForKey(`${a}/${b}`);
  if (section === "blog" && a && blogVisuals[a])
    return blogVisuals[a].motifs[0];
  if (section === "everyday-ai" && a && everydayVisuals[a])
    return everydayVisuals[a].motifs[0];
  if (section === "learn-ai-in-30-days") return "hourglass";
  if (section === "tracks") return "compass";
  const m = pickMotif(title);
  return m === "moon" ? "books" : m;
}

/** A short list of the guides and lessons we most want found, linked from hub pages. */
export function PopularGuides({
  title = "Popular on AI in Bed",
  exclude,
  limit,
  pictures = false,
}: {
  title?: string;
  exclude?: string;
  limit?: number;
  /** Picture cards instead of a text list (home page). */
  pictures?: boolean;
}) {
  const list = popularGuides.filter((g) => g.href !== exclude).slice(0, limit);
  return (
    <section className="popular-guides">
      <h2 className="section-title">{title}</h2>
      {pictures ? (
        <div className="art-tiles-compact">
          <ArtTiles
            items={list.map((g) => ({
              href: g.href,
              title: g.title,
              tag: g.note,
              motif: motifFor(g.href, g.title),
              seed: g.href,
            }))}
          />
        </div>
      ) : (
        <ul className="link-list">
          {list.map((g) => (
            <li key={g.href}>
              <Link href={g.href}>
                <span>{g.title}</span>
                <span className="muted">{g.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

import Link from "next/link";
import { ArtThumb } from "./cardArt";

export type ArtTile = { href: string; title: string; tag: string; motif: string; seed: string };

/** A row of illustrated link cards (home page: guides, case studies, posts). */
export function ArtTiles({ items }: { items: ArtTile[] }) {
  return (
    <ul className="art-tiles">
      {items.map((t) => (
        <li key={t.href}>
          <Link href={t.href} className="art-tile">
            <ArtThumb motif={t.motif} seedKey={t.seed} />
            <span className="at-tag">{t.tag}</span>
            <span className="at-title">{t.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

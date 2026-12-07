import Link from "next/link";
import { trackLessons, tracks } from "@/content/tracks";
import { Fragment } from "react";
import { MotifSvg, accentFor } from "./cardArt";
import { Icon } from "./Icon";
import { motifForKey } from "@/lib/lessonMotif";
import { TrackMeter } from "./TrackPath";

/** Cards linking to each learning track. */
export function TrackGrid() {
  return (
    <div className="track-grid">
      {tracks.map((t) => {
        const steps = trackLessons(t);
        return (
          <Link key={t.id} href={`/tracks/${t.id}`} className="track-card">
            <span className="track-for">{t.forWho}</span>
            <span className="track-name">{t.name}</span>
            <span className="track-tag">{t.tagline}</span>
            <span className="track-trail" aria-hidden>
              {t.steps.slice(0, 4).map((k, i) => (
                <Fragment key={k}>
                  {i > 0 && <span className="tt-line" />}
                  <span className="tt-dot" style={{ ["--art" as string]: accentFor(k) }}>
                    <MotifSvg motif={motifForKey(k)} />
                  </span>
                </Fragment>
              ))}
              {t.steps.length > 4 && <span className="tt-more">+{t.steps.length - 4}</span>}
            </span>
            <span className="track-foot">
              <Icon name="route" size={16} /> {steps.length} lessons · about {steps.reduce((n, s) => n + s.lesson.minutes, 0)} min
            </span>
            <TrackMeter steps={t.steps} />
          </Link>
        );
      })}
    </div>
  );
}

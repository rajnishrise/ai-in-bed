"use client";

import { useProgress } from "./progress";

/**
 * Progress bar for one level. Takes only the level id and lesson slugs: passing the whole Level object
 * would serialise every lesson's full text into the page's client payload.
 */
export function LevelMeter({ levelId, slugs }: { levelId: string; slugs: string[] }) {
  const { isDone } = useProgress();
  const n = slugs.filter((s) => isDone(`${levelId}/${s}`)).length;
  const total = slugs.length;
  return (
    <div className="meter" aria-label={`${n} of ${total} lessons finished`}>
      <div className="meter-track">
        <div className="meter-fill" style={{ width: `${(n / total) * 100}%` }} />
      </div>
      <span className="meter-label">
        {n}/{total} done
      </span>
    </div>
  );
}

import { cardArt } from "@/content/cardArt";
import { pickMotif } from "@/components/cardArt/pick";
import type { Lesson } from "@/content/types";
import { levels } from "@/content";

/** The drawing that stands for a lesson on paths: a guess from its title and summary, else its first illustrated card. */
export function lessonMotif(levelId: string, lesson: Pick<Lesson, "slug" | "title" | "summary" | "blocks">): string {
  const guess = pickMotif(`${lesson.title} ${lesson.summary}`);
  if (guess !== "moon") return guess;
  for (const b of lesson.blocks) {
    const t = (b as { title?: string }).title;
    if (t && cardArt[`${levelId}/${lesson.slug}|${t}`]) return cardArt[`${levelId}/${lesson.slug}|${t}`];
  }
  return guess;
}

let byKey: Map<string, string> | undefined;
/** Same, by lesson key ("level/slug"). */
export function motifForKey(key: string): string {
  byKey ??= new Map(levels.flatMap((l) => l.lessons.map((s) => [`${l.id}/${s.slug}`, lessonMotif(l.id, s)] as const)));
  return byKey.get(key) ?? "moon";
}

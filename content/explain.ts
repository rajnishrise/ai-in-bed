/**
 * "✦ Explain this": a plainer re-telling of each lesson card, plus an everyday
 * example. Written by hand, no AI at runtime. Keyed by "level/slug", then by the
 * card's exact title (emoji included), as in the lesson files.
 *
 * Each entry is [in plain words, for example]. Keep both short: two or three
 * sentences each, no new jargon, and never contradict the card.
 */
import { explainBeginner } from "./explain-beginner";
import { explainIntermediate } from "./explain-intermediate";
import { explainAdvanced } from "./explain-advanced";

export type Explain = [simple: string, example: string];
export type ExplainMap = Record<string, Record<string, Explain>>;

const all: ExplainMap = { ...explainBeginner, ...explainIntermediate, ...explainAdvanced };

export function cardExplain(levelId: string, slug: string, title: string): Explain | undefined {
  return all[`${levelId}/${slug}`]?.[title];
}

export const explainedCardCount = Object.values(all).reduce((n, m) => n + Object.keys(m).length, 0);

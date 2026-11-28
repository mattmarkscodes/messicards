import type { CardData } from "./types";

export type CardSortOrder = "narrative" | "chronological" | "value";

/** Return a new array so sorting the grid never changes the detail order. */
export function sortCards<T extends CardData>(cards: readonly T[], order: CardSortOrder): T[] {
  return [...cards].sort((a, b) => {
    if (order === "chronological") return a.year - b.year;
    if (order === "value") {
      if (a.value === undefined) return b.value === undefined ? 0 : 1;
      if (b.value === undefined) return -1;
      return b.value - a.value;
    }
    return 0;
  });
}

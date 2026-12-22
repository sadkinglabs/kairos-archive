/** The set symbol printed beside the artist's name, as a reader sees it.
 *
 * It is a fact about one printing, never about its set: a reprint can keep
 * an older set's mark, and most promos carry none. The registry records it
 * (schema 14), so the words here only spell its values. The artwork lives
 * in src/assets/set-symbols, one file per value, named after it. */

/** The registry's names for the marks, spelled for a reader. */
export const SET_SYMBOL_LABELS: Record<string, string> = {
  alpha: "Alpha",
  beta: "Beta",
  arthurian_legends: "Arthurian Legends",
  gothic: "Gothic",
  frost_mage_vs_lavamancer: "Frost Mage Vs. Lavamancer",
  baldassares_travels: "Baldassare’s Travels",
  team_covenant: "Team Covenant",
  alpha_investments: "Alpha Investments",
};

/** What to say about a printing's mark; null when there is nothing to say,
 * because the release predates the field. A mark this build has no label
 * for (a new set's) is spelled out from its own name, so a new release
 * shows it at once and only the artwork waits for a new file. */
export function setSymbolText(symbol: string | null | undefined): string | null {
  if (symbol === undefined) return null;
  if (symbol === null) return "Not recorded";
  if (symbol === "absent") return "None printed";
  return SET_SYMBOL_LABELS[symbol] ?? symbol.split("_").filter(Boolean).map(w => w[0]!.toUpperCase() + w.slice(1)).join(" ");
}

import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SET_SYMBOL_LABELS, setSymbolText } from "./setSymbol";

const DIR = "src/assets/set-symbols";
const files = readdirSync(DIR).sort();

describe("set symbols", () => {
  it("tells no mark, an unknown mark and an older release apart", () => {
    expect(setSymbolText("absent")).toBe("None printed");
    expect(setSymbolText(null)).toBe("Not recorded");
    expect(setSymbolText(undefined)).toBeNull();
  });
  it("spells a known mark, and a new one from its own name", () => {
    expect(setSymbolText("frost_mage_vs_lavamancer")).toBe("Frost Mage Vs. Lavamancer");
    expect(setSymbolText("some_new_set")).toBe("Some New Set");
  });
  it("has artwork for every named mark, and no stray file", () => {
    expect(files).toEqual(Object.keys(SET_SYMBOL_LABELS).map(name => `${name}.svg`).sort());
  });
  it("draws in the text colour, so both themes read, and carries nothing but shapes", () => {
    for (const file of files) {
      const svg = readFileSync(`${DIR}/${file}`, "utf-8");
      expect(svg, file).toContain("currentColor");
      expect(svg, file).toContain('viewBox="0 0 100 100"');
      expect(svg, file).not.toMatch(/<script|<style|<image|<foreignObject|\son\w+=|href=|url\(/i);
    }
  });
});

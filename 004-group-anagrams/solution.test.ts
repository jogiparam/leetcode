import { describe, expect, it } from "vitest";
import { groupAnagrams } from "./solution";

/** Normalize groups for comparison: sort within each group, then sort groups. */
function normalize(groups: string[][]): string[][] {
  return groups
    .map((g) => [...g].sort())
    .sort((a, b) => a[0].localeCompare(b[0]));
}

describe("groupAnagrams", () => {
  it("groups the classic example", () => {
    expect(
      normalize(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])),
    ).toEqual([
      ["ate", "eat", "tea"],
      ["bat"],
      ["nat", "tan"],
    ]);
  });

  it("handles a single empty string", () => {
    expect(groupAnagrams([""])).toEqual([[""]]);
  });

  it("handles a single character", () => {
    expect(groupAnagrams(["a"])).toEqual([["a"]]);
  });

  it("handles an empty input", () => {
    expect(groupAnagrams([])).toEqual([]);
  });
});

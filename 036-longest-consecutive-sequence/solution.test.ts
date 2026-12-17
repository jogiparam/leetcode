import { describe, expect, it } from "vitest";
import { longestConsecutive } from "./solution";

describe("longestConsecutive", () => {
  it("solves the classic example", () => {
    expect(longestConsecutive([100, 4, 200, 1, 3, 2])).toBe(4);
  });

  it("solves the longer example", () => {
    expect(longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1])).toBe(9);
  });

  it("returns 0 for an empty array", () => {
    expect(longestConsecutive([])).toBe(0);
  });

  it("ignores duplicates", () => {
    expect(longestConsecutive([1, 2, 2, 3, 3, 3])).toBe(3);
  });

  it("handles negative numbers", () => {
    expect(longestConsecutive([-2, -1, 0, 5, 6])).toBe(3);
  });

  it("returns 1 when nothing is consecutive", () => {
    expect(longestConsecutive([10, 30, 50])).toBe(1);
  });
});

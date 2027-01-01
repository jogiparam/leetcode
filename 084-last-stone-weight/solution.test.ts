import { describe, expect, it } from "vitest";
import { lastStoneWeight } from "./solution";

describe("lastStoneWeight", () => {
  it("solves the first example", () => {
    expect(lastStoneWeight([2, 7, 4, 1, 8, 1])).toBe(1);
  });

  it("solves the second example", () => {
    expect(lastStoneWeight([1])).toBe(1);
  });

  it("returns 0 when equal stones cancel out", () => {
    expect(lastStoneWeight([3, 3])).toBe(0);
  });

  it("returns the difference of two unequal stones", () => {
    expect(lastStoneWeight([5, 2])).toBe(3);
  });

  it("handles all stones cancelling in pairs", () => {
    expect(lastStoneWeight([2, 2, 4, 4])).toBe(0);
  });

  it("handles a leftover after several smashes", () => {
    expect(lastStoneWeight([10, 4, 2, 10])).toBe(2);
  });
});

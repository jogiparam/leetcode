import { describe, expect, it } from "vitest";
import { rob } from "./solution";

describe("rob", () => {
  it("solves the first example", () => {
    expect(rob([1, 2, 3, 1])).toBe(4);
  });

  it("solves the second example", () => {
    expect(rob([2, 7, 9, 3, 1])).toBe(12);
  });

  it("returns the only house's amount", () => {
    expect(rob([5])).toBe(5);
  });

  it("picks the larger of two adjacent houses", () => {
    expect(rob([2, 1])).toBe(2);
    expect(rob([1, 2])).toBe(2);
  });

  it("skips a small middle house to take both ends", () => {
    expect(rob([10, 1, 10])).toBe(20);
  });

  it("handles all-equal amounts", () => {
    expect(rob([3, 3, 3, 3, 3])).toBe(9);
  });

  it("handles zeroes", () => {
    expect(rob([0, 0, 0])).toBe(0);
  });
});

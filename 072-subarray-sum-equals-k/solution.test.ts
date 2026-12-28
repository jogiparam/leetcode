import { describe, expect, it } from "vitest";
import { subarraySum } from "./solution";

describe("subarraySum", () => {
  it("solves the first example", () => {
    expect(subarraySum([1, 1, 1], 2)).toBe(2);
  });

  it("solves the second example", () => {
    expect(subarraySum([1, 2, 3], 3)).toBe(2);
  });

  it("handles negative numbers", () => {
    expect(subarraySum([1, -1, 0], 0)).toBe(3);
  });

  it("counts overlapping windows with zeros", () => {
    expect(subarraySum([0, 0, 0], 0)).toBe(6);
  });

  it("returns zero when nothing matches", () => {
    expect(subarraySum([1, 2, 3], 7)).toBe(0);
  });

  it("handles a single element", () => {
    expect(subarraySum([5], 5)).toBe(1);
    expect(subarraySum([5], 4)).toBe(0);
  });
});

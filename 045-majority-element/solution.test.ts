import { describe, expect, it } from "vitest";
import { majorityElement } from "./solution";

describe("majorityElement", () => {
  it("solves the first example", () => {
    expect(majorityElement([3, 2, 3])).toBe(3);
  });

  it("solves the second example", () => {
    expect(majorityElement([2, 2, 1, 1, 1, 2, 2])).toBe(2);
  });

  it("returns the only element of a single-element array", () => {
    expect(majorityElement([7])).toBe(7);
  });

  it("handles negative values", () => {
    expect(majorityElement([-1, -1, -2])).toBe(-1);
  });

  it("finds a majority that appears late", () => {
    expect(majorityElement([1, 2, 3, 3, 3, 3, 3])).toBe(3);
  });
});

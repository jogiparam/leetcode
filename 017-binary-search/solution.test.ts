import { describe, expect, it } from "vitest";
import { search } from "./solution";

describe("search", () => {
  it("finds a target in the middle", () => {
    expect(search([-1, 0, 3, 5, 9, 12], 9)).toBe(4);
  });

  it("returns -1 when the target is absent", () => {
    expect(search([-1, 0, 3, 5, 9, 12], 2)).toBe(-1);
  });

  it("finds the first and last elements", () => {
    expect(search([1, 2, 3, 4, 5], 1)).toBe(0);
    expect(search([1, 2, 3, 4, 5], 5)).toBe(4);
  });

  it("handles a single-element array", () => {
    expect(search([5], 5)).toBe(0);
    expect(search([5], 3)).toBe(-1);
  });

  it("handles an empty array", () => {
    expect(search([], 1)).toBe(-1);
  });

  it("handles targets outside the array range", () => {
    expect(search([10, 20, 30], 5)).toBe(-1);
    expect(search([10, 20, 30], 40)).toBe(-1);
  });
});

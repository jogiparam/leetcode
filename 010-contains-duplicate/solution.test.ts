import { describe, expect, it } from "vitest";
import { containsDuplicate } from "./solution";

describe("containsDuplicate", () => {
  it("finds a duplicate in the classic example", () => {
    expect(containsDuplicate([1, 2, 3, 1])).toBe(true);
  });

  it("returns false when every element is distinct", () => {
    expect(containsDuplicate([1, 2, 3, 4])).toBe(false);
  });

  it("finds a duplicate among many distinct values", () => {
    expect(containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2])).toBe(true);
  });

  it("handles empty and single-element arrays", () => {
    expect(containsDuplicate([])).toBe(false);
    expect(containsDuplicate([7])).toBe(false);
  });
});

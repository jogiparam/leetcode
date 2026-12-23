import { describe, expect, it } from "vitest";
import { missingNumber } from "./solution";

describe("missingNumber", () => {
  it("solves the first example", () => {
    expect(missingNumber([3, 0, 1])).toBe(2);
  });

  it("solves the second example", () => {
    expect(missingNumber([0, 1])).toBe(2);
  });

  it("solves the third example", () => {
    expect(missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1])).toBe(8);
  });

  it("finds zero missing", () => {
    expect(missingNumber([1, 2, 3])).toBe(0);
  });

  it("handles a single element", () => {
    expect(missingNumber([0])).toBe(1);
    expect(missingNumber([1])).toBe(0);
  });

  it("finds n missing", () => {
    expect(missingNumber([0, 1, 2, 3, 4])).toBe(5);
  });
});

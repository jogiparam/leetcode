import { describe, expect, it } from "vitest";
import { fromArray, reverseList, toArray } from "./solution";

describe("reverseList", () => {
  it("reverses the classic example", () => {
    expect(toArray(reverseList(fromArray([1, 2, 3, 4, 5])))).toEqual([
      5, 4, 3, 2, 1,
    ]);
  });

  it("reverses a two-element list", () => {
    expect(toArray(reverseList(fromArray([1, 2])))).toEqual([2, 1]);
  });

  it("leaves a single-element list unchanged", () => {
    expect(toArray(reverseList(fromArray([1])))).toEqual([1]);
  });

  it("handles an empty list", () => {
    expect(reverseList(null)).toBeNull();
  });
});

import { describe, expect, it } from "vitest";
import { fromArray, mergeTwoLists, toArray } from "./solution";

describe("mergeTwoLists", () => {
  it("merges the classic example", () => {
    const merged = mergeTwoLists(fromArray([1, 2, 4]), fromArray([1, 3, 4]));
    expect(toArray(merged)).toEqual([1, 1, 2, 3, 4, 4]);
  });

  it("returns the non-empty list when one list is empty", () => {
    expect(toArray(mergeTwoLists(null, fromArray([0])))).toEqual([0]);
    expect(toArray(mergeTwoLists(fromArray([5]), null))).toEqual([5]);
  });

  it("returns null when both lists are empty", () => {
    expect(mergeTwoLists(null, null)).toBeNull();
  });

  it("handles lists of different lengths", () => {
    const merged = mergeTwoLists(fromArray([2]), fromArray([1, 3, 5, 7]));
    expect(toArray(merged)).toEqual([1, 2, 3, 5, 7]);
  });
});

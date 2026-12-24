import { describe, expect, it } from "vitest";
import { fromLevelOrder, isSameTree } from "./solution";

describe("isSameTree", () => {
  it("solves the first example", () => {
    expect(
      isSameTree(fromLevelOrder([1, 2, 3]), fromLevelOrder([1, 2, 3])),
    ).toBe(true);
  });

  it("solves the second example", () => {
    expect(
      isSameTree(fromLevelOrder([1, 2]), fromLevelOrder([1, null, 2])),
    ).toBe(false);
  });

  it("solves the third example", () => {
    expect(
      isSameTree(fromLevelOrder([1, 2, 1]), fromLevelOrder([1, 1, 2])),
    ).toBe(false);
  });

  it("treats two empty trees as the same", () => {
    expect(isSameTree(null, null)).toBe(true);
  });

  it("distinguishes empty from non-empty", () => {
    expect(isSameTree(fromLevelOrder([1]), null)).toBe(false);
    expect(isSameTree(null, fromLevelOrder([1]))).toBe(false);
  });

  it("matches identical skewed trees", () => {
    expect(
      isSameTree(
        fromLevelOrder([1, null, 2, null, 3]),
        fromLevelOrder([1, null, 2, null, 3]),
      ),
    ).toBe(true);
  });
});

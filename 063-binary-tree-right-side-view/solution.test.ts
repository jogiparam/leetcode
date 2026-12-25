import { describe, expect, it } from "vitest";
import { fromLevelOrder, rightSideView } from "./solution";

describe("rightSideView", () => {
  it("solves the first example", () => {
    expect(rightSideView(fromLevelOrder([1, 2, 3, null, 5, null, 4]))).toEqual(
      [1, 3, 4],
    );
  });

  it("solves the second example", () => {
    expect(
      rightSideView(fromLevelOrder([1, 2, 3, 4, null, null, null, 5])),
    ).toEqual([1, 3, 4, 5]);
  });

  it("returns an empty view for an empty tree", () => {
    expect(rightSideView(null)).toEqual([]);
  });

  it("returns the single node for a one-node tree", () => {
    expect(rightSideView(fromLevelOrder([1]))).toEqual([1]);
  });

  it("sees left children when there is no right child at a depth", () => {
    expect(rightSideView(fromLevelOrder([1, 2, null, 3]))).toEqual([1, 2, 3]);
  });

  it("follows a right-skewed tree all the way down", () => {
    expect(rightSideView(fromLevelOrder([1, null, 2, null, 3]))).toEqual([
      1, 2, 3,
    ]);
  });
});

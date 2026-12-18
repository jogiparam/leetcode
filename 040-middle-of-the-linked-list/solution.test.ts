import { describe, expect, it } from "vitest";
import { fromArray, middleNode, toArray } from "./solution";

describe("middleNode", () => {
  it("solves the first example", () => {
    expect(toArray(middleNode(fromArray([1, 2, 3, 4, 5])))).toEqual([3, 4, 5]);
  });

  it("returns the second middle for even lengths", () => {
    expect(toArray(middleNode(fromArray([1, 2, 3, 4, 5, 6])))).toEqual([4, 5, 6]);
  });

  it("returns the only node", () => {
    expect(toArray(middleNode(fromArray([1])))).toEqual([1]);
  });

  it("returns the second of two nodes", () => {
    expect(toArray(middleNode(fromArray([1, 2])))).toEqual([2]);
  });
});

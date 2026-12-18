import { describe, expect, it } from "vitest";
import { fromArray, removeNthFromEnd, toArray } from "./solution";

describe("removeNthFromEnd", () => {
  it("solves the first example", () => {
    expect(toArray(removeNthFromEnd(fromArray([1, 2, 3, 4, 5]), 2))).toEqual([
      1, 2, 3, 5,
    ]);
  });

  it("removes the only node", () => {
    expect(toArray(removeNthFromEnd(fromArray([1]), 1))).toEqual([]);
  });

  it("removes the head of a two-node list", () => {
    expect(toArray(removeNthFromEnd(fromArray([1, 2]), 2))).toEqual([2]);
  });

  it("removes the tail", () => {
    expect(toArray(removeNthFromEnd(fromArray([1, 2, 3]), 1))).toEqual([1, 2]);
  });

  it("removes the head of a longer list", () => {
    expect(toArray(removeNthFromEnd(fromArray([1, 2, 3]), 3))).toEqual([2, 3]);
  });
});

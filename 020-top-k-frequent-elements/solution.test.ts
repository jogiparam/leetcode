import { describe, expect, it } from "vitest";
import { topKFrequent } from "./solution";

describe("topKFrequent", () => {
  it("returns the two most frequent elements", () => {
    expect(topKFrequent([1, 1, 1, 2, 2, 3], 2).sort()).toEqual([1, 2]);
  });

  it("handles a single distinct element", () => {
    expect(topKFrequent([1], 1)).toEqual([1]);
  });

  it("returns every element when k equals the distinct count", () => {
    expect(topKFrequent([4, 4, 5, 6], 3).sort()).toEqual([4, 5, 6]);
  });

  it("handles negative numbers", () => {
    expect(topKFrequent([-1, -1, 2, 2, 2, 3], 2).sort((a, b) => a - b)).toEqual([-1, 2]);
  });

  it("returns exactly k elements", () => {
    expect(topKFrequent([1, 2, 3, 4, 5, 5, 5], 1)).toEqual([5]);
  });
});

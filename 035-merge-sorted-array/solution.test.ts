import { describe, expect, it } from "vitest";
import { merge } from "./solution";

describe("merge", () => {
  it("solves the classic example", () => {
    const nums1 = [1, 2, 3, 0, 0, 0];
    merge(nums1, 3, [2, 5, 6], 3);
    expect(nums1).toEqual([1, 2, 2, 3, 5, 6]);
  });

  it("handles an empty nums2", () => {
    const nums1 = [1];
    merge(nums1, 1, [], 0);
    expect(nums1).toEqual([1]);
  });

  it("handles an empty nums1 prefix", () => {
    const nums1 = [0];
    merge(nums1, 0, [1], 1);
    expect(nums1).toEqual([1]);
  });

  it("merges when every nums2 element is smaller", () => {
    const nums1 = [4, 5, 6, 0, 0, 0];
    merge(nums1, 3, [1, 2, 3], 3);
    expect(nums1).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("keeps duplicates from both sides", () => {
    const nums1 = [2, 2, 0, 0];
    merge(nums1, 2, [2, 2], 2);
    expect(nums1).toEqual([2, 2, 2, 2]);
  });
});

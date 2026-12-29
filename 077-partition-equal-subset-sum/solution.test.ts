import { describe, expect, it } from "vitest";
import { canPartition } from "./solution";

describe("canPartition", () => {
  it("solves the first example", () => {
    expect(canPartition([1, 5, 11, 5])).toBe(true);
  });

  it("solves the second example", () => {
    expect(canPartition([1, 2, 3, 5])).toBe(false);
  });

  it("handles two equal elements", () => {
    expect(canPartition([3, 3])).toBe(true);
  });

  it("handles a single element", () => {
    expect(canPartition([1])).toBe(false);
  });

  it("handles one element dominating the rest", () => {
    expect(canPartition([1, 2, 10])).toBe(false);
  });

  it("finds a partition that is not a prefix", () => {
    expect(canPartition([2, 3, 4, 5])).toBe(true);
  });
});

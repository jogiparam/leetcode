import { describe, expect, it } from "vitest";
import { minSubArrayLen } from "./solution";

describe("minSubArrayLen", () => {
  it("solves the classic examples", () => {
    expect(minSubArrayLen(7, [2, 3, 1, 2, 4, 3])).toBe(2);
    expect(minSubArrayLen(4, [1, 4, 4])).toBe(1);
    expect(minSubArrayLen(11, [1, 1, 1, 1, 1, 1, 1, 1])).toBe(0);
  });

  it("uses the whole array when needed", () => {
    expect(minSubArrayLen(6, [1, 2, 3])).toBe(3);
  });

  it("prefers a later shorter window", () => {
    expect(minSubArrayLen(5, [1, 1, 1, 1, 1, 5])).toBe(1);
  });

  it("handles a single element", () => {
    expect(minSubArrayLen(3, [3])).toBe(1);
    expect(minSubArrayLen(4, [3])).toBe(0);
  });
});

import { describe, expect, it } from "vitest";
import { maxProfit } from "./solution";

describe("maxProfit", () => {
  it("buys low and sells high", () => {
    expect(maxProfit([7, 1, 5, 3, 6, 4])).toBe(5);
  });

  it("returns 0 when prices only fall", () => {
    expect(maxProfit([7, 6, 4, 3, 1])).toBe(0);
  });

  it("returns 0 for a single day", () => {
    expect(maxProfit([1])).toBe(0);
  });

  it("does not sell before buying", () => {
    expect(maxProfit([2, 4, 1])).toBe(2);
  });
});

import { describe, expect, it } from "vitest";
import { coinChange } from "./solution";

describe("coinChange", () => {
  it("solves the classic example", () => {
    expect(coinChange([1, 2, 5], 11)).toBe(3);
  });

  it("returns -1 when the amount cannot be formed", () => {
    expect(coinChange([2], 3)).toBe(-1);
  });

  it("needs zero coins for a zero amount", () => {
    expect(coinChange([1], 0)).toBe(0);
  });

  it("beats the greedy choice", () => {
    // Greedy takes 4 + 1 + 1; the optimum is 3 + 3.
    expect(coinChange([1, 3, 4], 6)).toBe(2);
  });

  it("handles larger amounts", () => {
    expect(coinChange([1, 2, 5], 100)).toBe(20);
    expect(coinChange([186, 419, 83, 408], 6249)).toBe(20);
  });
});

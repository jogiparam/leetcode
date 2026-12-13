import { describe, expect, it } from "vitest";
import { maxArea } from "./solution";

describe("maxArea", () => {
  it("finds the classic example container", () => {
    expect(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7])).toBe(49);
  });

  it("handles two lines", () => {
    expect(maxArea([1, 1])).toBe(1);
  });

  it("prefers width when heights are equal", () => {
    expect(maxArea([5, 5, 5, 5])).toBe(15);
  });

  it("handles a taller interior wall", () => {
    expect(maxArea([2, 3, 10, 5, 7, 8, 9])).toBe(36);
  });

  it("returns zero when a wall has zero height at both ends", () => {
    expect(maxArea([0, 0])).toBe(0);
  });
});

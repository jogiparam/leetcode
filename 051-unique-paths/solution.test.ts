import { describe, expect, it } from "vitest";
import { uniquePaths } from "./solution";

describe("uniquePaths", () => {
  it("solves the first example", () => {
    expect(uniquePaths(3, 7)).toBe(28);
  });

  it("solves the second example", () => {
    expect(uniquePaths(3, 2)).toBe(3);
  });

  it("returns 1 for a single cell", () => {
    expect(uniquePaths(1, 1)).toBe(1);
  });

  it("returns 1 for a single row or column", () => {
    expect(uniquePaths(1, 10)).toBe(1);
    expect(uniquePaths(10, 1)).toBe(1);
  });

  it("counts a square grid", () => {
    expect(uniquePaths(3, 3)).toBe(6);
    expect(uniquePaths(4, 4)).toBe(20);
  });

  it("is symmetric in m and n", () => {
    expect(uniquePaths(2, 5)).toBe(uniquePaths(5, 2));
  });
});

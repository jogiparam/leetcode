import { describe, expect, it } from "vitest";
import { generate } from "./solution";

describe("generate", () => {
  it("solves the first example", () => {
    expect(generate(5)).toEqual([
      [1],
      [1, 1],
      [1, 2, 1],
      [1, 3, 3, 1],
      [1, 4, 6, 4, 1],
    ]);
  });

  it("solves the second example", () => {
    expect(generate(1)).toEqual([[1]]);
  });

  it("builds two rows", () => {
    expect(generate(2)).toEqual([[1], [1, 1]]);
  });

  it("keeps rows symmetric with 1s at both ends", () => {
    const triangle = generate(10);
    for (const row of triangle) {
      expect(row[0]).toBe(1);
      expect(row[row.length - 1]).toBe(1);
      expect(row).toEqual([...row].reverse());
    }
  });

  it("each row sums to a power of two", () => {
    const triangle = generate(8);
    triangle.forEach((row, index) => {
      expect(row.reduce((sum, value) => sum + value, 0)).toBe(2 ** index);
    });
  });
});

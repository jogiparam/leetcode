import { describe, expect, it } from "vitest";
import { insert } from "./solution";

describe("insert", () => {
  it("solves the first example", () => {
    expect(insert([[1, 3], [6, 9]], [2, 5])).toEqual([[1, 5], [6, 9]]);
  });

  it("merges across several intervals", () => {
    expect(
      insert([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]),
    ).toEqual([[1, 2], [3, 10], [12, 16]]);
  });

  it("inserts into an empty list", () => {
    expect(insert([], [5, 7])).toEqual([[5, 7]]);
  });

  it("inserts before all intervals", () => {
    expect(insert([[3, 4]], [1, 2])).toEqual([[1, 2], [3, 4]]);
  });

  it("inserts after all intervals", () => {
    expect(insert([[1, 2]], [3, 4])).toEqual([[1, 2], [3, 4]]);
  });

  it("merges touching intervals", () => {
    expect(insert([[1, 2], [3, 4]], [2, 3])).toEqual([[1, 4]]);
  });
});

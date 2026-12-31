import { describe, expect, it } from "vitest";
import { canFinish } from "./solution";

describe("canFinish", () => {
  it("solves the first example", () => {
    expect(canFinish(2, [[1, 0]])).toBe(true);
  });

  it("solves the second example (mutual prerequisite)", () => {
    expect(
      canFinish(2, [
        [1, 0],
        [0, 1],
      ]),
    ).toBe(false);
  });

  it("handles no prerequisites", () => {
    expect(canFinish(3, [])).toBe(true);
  });

  it("handles a single course", () => {
    expect(canFinish(1, [])).toBe(true);
  });

  it("handles a long chain", () => {
    expect(
      canFinish(5, [
        [1, 0],
        [2, 1],
        [3, 2],
        [4, 3],
      ]),
    ).toBe(true);
  });

  it("detects a cycle in one component while another is fine", () => {
    expect(
      canFinish(6, [
        [1, 0],
        [3, 2],
        [4, 3],
        [2, 4],
        [5, 0],
      ]),
    ).toBe(false);
  });

  it("handles a diamond dependency", () => {
    expect(
      canFinish(4, [
        [1, 0],
        [2, 0],
        [3, 1],
        [3, 2],
      ]),
    ).toBe(true);
  });
});

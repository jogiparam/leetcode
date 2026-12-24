import { describe, expect, it } from "vitest";
import { canJump } from "./solution";

describe("canJump", () => {
  it("solves the first example", () => {
    expect(canJump([2, 3, 1, 1, 4])).toBe(true);
  });

  it("solves the second example", () => {
    expect(canJump([3, 2, 1, 0, 4])).toBe(false);
  });

  it("handles a single element", () => {
    expect(canJump([0])).toBe(true);
  });

  it("cannot move past a leading zero", () => {
    expect(canJump([0, 1])).toBe(false);
  });

  it("reaches the end with exact jumps", () => {
    expect(canJump([1, 1, 1, 1])).toBe(true);
  });

  it("jumps over a zero in the middle", () => {
    expect(canJump([2, 0, 0])).toBe(true);
    expect(canJump([1, 0, 1])).toBe(false);
  });
});

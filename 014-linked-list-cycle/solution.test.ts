import { describe, expect, it } from "vitest";
import { fromArray, fromArrayWithCycle, hasCycle } from "./solution";

describe("hasCycle", () => {
  it("detects a cycle back to the second node", () => {
    expect(hasCycle(fromArrayWithCycle([3, 2, 0, -4], 1))).toBe(true);
  });

  it("detects a cycle back to the head", () => {
    expect(hasCycle(fromArrayWithCycle([1, 2], 0))).toBe(true);
  });

  it("detects a single node pointing at itself", () => {
    expect(hasCycle(fromArrayWithCycle([1], 0))).toBe(true);
  });

  it("returns false for an acyclic list", () => {
    expect(hasCycle(fromArray([1, 2, 3]))).toBe(false);
  });

  it("returns false for a single node and for an empty list", () => {
    expect(hasCycle(fromArray([1]))).toBe(false);
    expect(hasCycle(null)).toBe(false);
  });
});

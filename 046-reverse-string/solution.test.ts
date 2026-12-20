import { describe, expect, it } from "vitest";
import { reverseString } from "./solution";

describe("reverseString", () => {
  it("solves the first example", () => {
    const s = ["h", "e", "l", "l", "o"];
    reverseString(s);
    expect(s).toEqual(["o", "l", "l", "e", "h"]);
  });

  it("solves the second example", () => {
    const s = ["H", "a", "n", "n", "a", "h"];
    reverseString(s);
    expect(s).toEqual(["h", "a", "n", "n", "a", "H"]);
  });

  it("leaves a single character unchanged", () => {
    const s = ["a"];
    reverseString(s);
    expect(s).toEqual(["a"]);
  });

  it("handles an empty array", () => {
    const s: string[] = [];
    reverseString(s);
    expect(s).toEqual([]);
  });

  it("reverses an even-length array", () => {
    const s = ["a", "b", "c", "d"];
    reverseString(s);
    expect(s).toEqual(["d", "c", "b", "a"]);
  });
});

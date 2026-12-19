import { describe, expect, it } from "vitest";
import { evalRPN } from "./solution";

describe("evalRPN", () => {
  it("solves the first example", () => {
    expect(evalRPN(["2", "1", "+", "3", "*"])).toBe(9);
  });

  it("solves the second example", () => {
    expect(evalRPN(["4", "13", "5", "/", "+"])).toBe(6);
  });

  it("solves the third example", () => {
    expect(
      evalRPN([
        "10",
        "6",
        "9",
        "3",
        "+",
        "-11",
        "*",
        "/",
        "*",
        "17",
        "+",
        "5",
        "+",
      ]),
    ).toBe(22);
  });

  it("returns a single number unchanged", () => {
    expect(evalRPN(["42"])).toBe(42);
  });

  it("truncates division toward zero for negatives", () => {
    expect(evalRPN(["-7", "2", "/"])).toBe(-3);
    expect(evalRPN(["7", "-2", "/"])).toBe(-3);
  });

  it("respects operand order for subtraction", () => {
    expect(evalRPN(["5", "3", "-"])).toBe(2);
    expect(evalRPN(["3", "5", "-"])).toBe(-2);
  });
});

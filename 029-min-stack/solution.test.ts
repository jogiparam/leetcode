import { describe, expect, it } from "vitest";
import { MinStack } from "./solution";

describe("MinStack", () => {
  it("solves the classic example", () => {
    const stack = new MinStack();
    stack.push(-2);
    stack.push(0);
    stack.push(-3);
    expect(stack.getMin()).toBe(-3);
    stack.pop();
    expect(stack.top()).toBe(0);
    expect(stack.getMin()).toBe(-2);
  });

  it("tracks the minimum through duplicate minimums", () => {
    const stack = new MinStack();
    stack.push(2);
    stack.push(1);
    stack.push(1);
    expect(stack.getMin()).toBe(1);
    stack.pop();
    expect(stack.getMin()).toBe(1);
    stack.pop();
    expect(stack.getMin()).toBe(2);
  });

  it("handles a single element", () => {
    const stack = new MinStack();
    stack.push(42);
    expect(stack.top()).toBe(42);
    expect(stack.getMin()).toBe(42);
  });

  it("restores earlier minimums after pops", () => {
    const stack = new MinStack();
    stack.push(5);
    stack.push(3);
    stack.push(7);
    stack.push(1);
    expect(stack.getMin()).toBe(1);
    stack.pop();
    expect(stack.getMin()).toBe(3);
    stack.pop();
    expect(stack.getMin()).toBe(3);
    stack.pop();
    expect(stack.getMin()).toBe(5);
  });
});

/**
 * LeetCode 150 — Evaluate Reverse Polish Notation (Medium)
 *
 * Evaluate an arithmetic expression given as tokens in Reverse
 * Polish Notation. Operators are "+", "-", "*", and "/". Division
 * truncates toward zero.
 *
 * Approach: scan the tokens with a stack. Numbers are pushed; when
 * an operator appears, pop the two most recent values (the first
 * popped is the right operand), apply the operator, and push the
 * result. The single remaining value is the answer.
 *
 * Time: O(n). Space: O(n).
 */
export function evalRPN(tokens: string[]): number {
  const stack: number[] = [];

  for (const token of tokens) {
    if (token === "+" || token === "-" || token === "*" || token === "/") {
      const right = stack.pop()!;
      const left = stack.pop()!;
      switch (token) {
        case "+":
          stack.push(left + right);
          break;
        case "-":
          stack.push(left - right);
          break;
        case "*":
          stack.push(left * right);
          break;
        case "/":
          stack.push(Math.trunc(left / right));
          break;
      }
    } else {
      stack.push(Number(token));
    }
  }

  return stack[0];
}

/**
 * LeetCode 20 — Valid Parentheses (Easy)
 *
 * Given a string of brackets, determine whether every opening bracket is
 * closed by the matching bracket in the correct order.
 *
 * Approach: push opening brackets onto a stack; on a closing bracket, pop
 * and check it matches. Valid iff the stack is empty at the end.
 *
 * Time: O(n) — one pass. Space: O(n) — the stack in the worst case.
 */
export function isValid(s: string): boolean {
  const closingToOpening: Record<string, string> = {
    ")": "(",
    "]": "[",
    "}": "{",
  };
  const stack: string[] = [];
  for (const ch of s) {
    if (ch === "(" || ch === "[" || ch === "{") {
      stack.push(ch);
    } else {
      if (stack.pop() !== closingToOpening[ch]) return false;
    }
  }
  return stack.length === 0;
}

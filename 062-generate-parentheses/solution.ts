/**
 * LeetCode 22 — Generate Parentheses (Medium)
 *
 * Given n pairs of parentheses, return every combination of
 * well-formed parentheses strings.
 *
 * Approach: backtracking. Track how many '(' and ')' have been
 * placed; an opening bracket may be added while fewer than n are
 * used, and a closing bracket only while it would not outnumber the
 * openings so far. A string of length 2n is a complete answer.
 *
 * Time: O(4^n / sqrt(n)) — the Catalan number of results, each of
 * length 2n. Space: O(n) recursion, excluding the output.
 */
export function generateParenthesis(n: number): string[] {
  const results: string[] = [];

  function backtrack(current: string, open: number, close: number): void {
    if (current.length === 2 * n) {
      results.push(current);
      return;
    }
    if (open < n) backtrack(current + "(", open + 1, close);
    if (close < open) backtrack(current + ")", open, close + 1);
  }

  backtrack("", 0, 0);
  return results;
}

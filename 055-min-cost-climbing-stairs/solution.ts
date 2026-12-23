/**
 * LeetCode 746 — Min Cost Climbing Stairs (Easy)
 *
 * Each step has a cost to leave it. From a step you may climb
 * one or two steps. Starting from step 0 or step 1, return the
 * minimum cost to reach the top (past the last step).
 *
 * Approach: track the cheapest cost to stand on the previous
 * two steps; each step adds its own cost to the cheaper of
 * the two ways to reach it.
 *
 * Time: O(n). Space: O(1).
 */
export function minCostClimbingStairs(cost: number[]): number {
  let prevTwo = 0;
  let prevOne = 0;

  for (let i = 2; i <= cost.length; i++) {
    const current = Math.min(prevOne + cost[i - 1], prevTwo + cost[i - 2]);
    prevTwo = prevOne;
    prevOne = current;
  }

  return prevOne;
}

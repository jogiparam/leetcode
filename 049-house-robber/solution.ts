/**
 * LeetCode 198 — House Robber (Medium)
 *
 * Given an array of amounts in houses along a street, return the
 * most money that can be robbed without robbing two adjacent houses.
 *
 * Approach: dynamic programming with two rolling values. For each
 * house, either skip it (keep the best total up to the previous
 * house) or rob it (its amount plus the best total up to the house
 * before the previous one). Only those two totals are needed, so
 * no DP array is required.
 *
 * Time: O(n). Space: O(1).
 */
export function rob(nums: number[]): number {
  let twoBack = 0; // best total considering houses before the previous one
  let oneBack = 0; // best total considering houses up to the previous one

  for (const amount of nums) {
    const best = Math.max(oneBack, twoBack + amount);
    twoBack = oneBack;
    oneBack = best;
  }

  return oneBack;
}

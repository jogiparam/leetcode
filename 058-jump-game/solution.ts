/**
 * LeetCode 55 — Jump Game (Medium)
 *
 * Each element of `nums` is the maximum jump length from that index.
 * Starting at index 0, return whether the last index is reachable.
 *
 * Approach: greedy sweep tracking the farthest index reachable so far.
 * If the current index ever lies beyond that reach, we are stuck;
 * otherwise extend the reach with this index's jump.
 *
 * Time: O(n). Space: O(1).
 */
export function canJump(nums: number[]): boolean {
  let farthest = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > farthest) return false;
    farthest = Math.max(farthest, i + nums[i]);
    if (farthest >= nums.length - 1) return true;
  }
  return true;
}

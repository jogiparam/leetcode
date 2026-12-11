/**
 * LeetCode 15 — 3Sum (Medium)
 *
 * Given an integer array `nums`, return all the triplets
 * `[nums[i], nums[j], nums[k]]` such that i != j != k and
 * nums[i] + nums[j] + nums[k] == 0. The solution set must not contain
 * duplicate triplets.
 *
 * Approach: sort the array, then fix the first element and sweep the
 * other two with converging pointers. Skip duplicate values for the
 * fixed element and for both pointers after a hit, so each distinct
 * triplet is emitted once. Once the fixed element is positive, no
 * later triplet can sum to zero, so the loop can stop early.
 *
 * Time: O(n^2) — one two-pointer sweep per fixed element after the
 * sort. Space: O(1) extra, besides the output (sorting is in place).
 */
export function threeSum(nums: number[]): number[][] {
  const result: number[][] = [];
  nums.sort((a, b) => a - b);
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    if (nums[i] > 0) break;
    let left = i + 1;
    let right = nums.length - 1;
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]]);
        while (left < right && nums[left] === nums[left + 1]) left++;
        while (left < right && nums[right] === nums[right - 1]) right--;
        left++;
        right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }
  return result;
}

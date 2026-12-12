/**
 * LeetCode 238 — Product of Array Except Self (Medium)
 *
 * Given an integer array, return an array where each element is the
 * product of every other element. Division is not allowed, and the
 * algorithm must run in O(n) time.
 *
 * Approach: two passes. The first pass stores, at each index, the
 * product of everything to its left. The second pass walks from the
 * right carrying the product of everything to the right and
 * multiplies it in. No extra array beyond the output is needed, so
 * the follow-up O(1) extra-space requirement is met.
 *
 * Time: O(n). Space: O(1) extra (the output array does not count).
 */
export function productExceptSelf(nums: number[]): number[] {
  const answer = new Array<number>(nums.length).fill(1);

  let prefix = 1;
  for (let i = 0; i < nums.length; i++) {
    answer[i] = prefix;
    prefix *= nums[i];
  }

  let suffix = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    answer[i] *= suffix;
    if (answer[i] === 0) answer[i] = 0; // normalize -0 to 0
    suffix *= nums[i];
  }

  return answer;
}

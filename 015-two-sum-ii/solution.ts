/**
 * LeetCode 167 — Two Sum II, Input Array Is Sorted (Medium)
 *
 * Given a 1-indexed array sorted in non-decreasing order and a target,
 * return the 1-based indices of the two numbers that add up to it.
 * Exactly one solution exists.
 *
 * Approach: two pointers from opposite ends. If the pair sums too low,
 * move the left pointer right; too high, move the right pointer left.
 * The sorted order guarantees the pointers converge on the answer.
 *
 * Time: O(n) — each pointer moves at most once per element.
 * Space: O(1) — two pointers.
 */
export function twoSum(numbers: number[], target: number): number[] {
  let left = 0;
  let right = numbers.length - 1;
  while (left < right) {
    const sum = numbers[left] + numbers[right];
    if (sum === target) return [left + 1, right + 1];
    if (sum < target) {
      left++;
    } else {
      right--;
    }
  }
  return [];
}

/**
 * LeetCode 215 — Kth Largest Element in an Array (Medium)
 *
 * Return the kth largest element in an unsorted array (kth in
 * sorted order, not kth distinct).
 *
 * Approach: quickselect — partition around a pivot like quicksort
 * but recurse only into the side containing the target index,
 * which is len - k in ascending order.
 *
 * Time: O(n) average, O(n^2) worst case. Space: O(1) besides
 * the recursion stack.
 */
export function findKthLargest(nums: number[], k: number): number {
  const target = nums.length - k;

  function partition(left: number, right: number): number {
    const pivotIndex = left + Math.floor(Math.random() * (right - left + 1));
    [nums[pivotIndex], nums[right]] = [nums[right], nums[pivotIndex]];
    const pivot = nums[right];
    let store = left;
    for (let i = left; i < right; i++) {
      if (nums[i] <= pivot) {
        [nums[store], nums[i]] = [nums[i], nums[store]];
        store++;
      }
    }
    [nums[store], nums[right]] = [nums[right], nums[store]];
    return store;
  }

  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const pivotIndex = partition(left, right);
    if (pivotIndex === target) return nums[pivotIndex];
    if (pivotIndex < target) left = pivotIndex + 1;
    else right = pivotIndex - 1;
  }
  return nums[target];
}

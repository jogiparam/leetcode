/**
 * LeetCode 88 — Merge Sorted Array (Easy)
 *
 * nums1 has length m + n with its first m elements sorted and the
 * rest as scratch space; nums2 has n sorted elements. Merge nums2
 * into nums1 in place so nums1 ends up sorted.
 *
 * Approach: fill nums1 from the back, always taking the larger of
 * the two remaining tail elements. Writing backwards means we
 * never overwrite an element of nums1 we still need to read.
 *
 * Time: O(m + n). Space: O(1).
 */
export function merge(nums1: number[], m: number, nums2: number[], n: number): void {
  let i = m - 1;
  let j = n - 1;
  let write = m + n - 1;

  while (j >= 0) {
    if (i >= 0 && nums1[i] > nums2[j]) {
      nums1[write] = nums1[i];
      i--;
    } else {
      nums1[write] = nums2[j];
      j--;
    }
    write--;
  }
}

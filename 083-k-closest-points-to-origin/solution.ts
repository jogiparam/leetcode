/**
 * LeetCode 973 — K Closest Points to Origin (Medium)
 *
 * Given an array of points and an integer k, return the k points
 * closest to the origin (0, 0). Distance is Euclidean, and the
 * answer may be returned in any order.
 *
 * Approach: compare squared distances (x^2 + y^2) to avoid the
 * square root — ordering is identical. Sort by squared distance
 * and take the first k. A max-heap of size k would give
 * O(n log k), but sorting is simpler and fast enough here.
 *
 * Time: O(n log n). Space: O(n) for the sorted copy.
 */
export function kClosest(points: number[][], k: number): number[][] {
  return [...points]
    .sort((a, b) => a[0] * a[0] + a[1] * a[1] - (b[0] * b[0] + b[1] * b[1]))
    .slice(0, k);
}

/**
 * LeetCode 56 — Merge Intervals (Medium)
 *
 * Given a list of intervals, merge all overlapping ones and return
 * the resulting non-overlapping intervals.
 *
 * Approach: sort by start time, then sweep once, extending the last
 * merged interval whenever the next one starts before it ends.
 *
 * Time: O(n log n) for the sort. Space: O(n) for the output.
 */
export function merge(intervals: number[][]): number[][] {
  if (intervals.length === 0) return [];

  const sorted = [...intervals].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const merged: number[][] = [[...sorted[0]]];

  for (let i = 1; i < sorted.length; i++) {
    const [start, end] = sorted[i];
    const last = merged[merged.length - 1];
    if (start <= last[1]) {
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }

  return merged;
}

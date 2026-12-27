/**
 * LeetCode 57 — Insert Interval (Medium)
 *
 * Given non-overlapping intervals sorted by start, insert a new
 * interval and merge any that overlap it.
 *
 * Approach: copy intervals ending before the new one starts,
 * absorb every overlapping interval into the new bounds, then
 * copy the rest.
 *
 * Time: O(n). Space: O(n) for the result.
 */
export function insert(intervals: number[][], newInterval: number[]): number[][] {
  const result: number[][] = [];
  let [start, end] = newInterval;
  let i = 0;

  while (i < intervals.length && intervals[i][1] < start) {
    result.push(intervals[i]);
    i++;
  }
  while (i < intervals.length && intervals[i][0] <= end) {
    start = Math.min(start, intervals[i][0]);
    end = Math.max(end, intervals[i][1]);
    i++;
  }
  result.push([start, end]);
  while (i < intervals.length) {
    result.push(intervals[i]);
    i++;
  }
  return result;
}

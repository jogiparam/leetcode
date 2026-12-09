/**
 * LeetCode 49 — Group Anagrams (Medium)
 *
 * Given an array of strings, group the anagrams together.
 *
 * Approach: use the sorted form of each string as the hash-map key, so all
 * anagrams of each other land in the same bucket.
 *
 * Time: O(n * k log k) — sorting each string of length k.
 * Space: O(n * k) — the grouped output.
 */
export function groupAnagrams(strs: string[]): string[][] {
  const groups = new Map<string, string[]>();
  for (const s of strs) {
    const key = [...s].sort().join("");
    const group = groups.get(key);
    if (group) {
      group.push(s);
    } else {
      groups.set(key, [s]);
    }
  }
  return [...groups.values()];
}

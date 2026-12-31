/**
 * LeetCode 139 — Word Break (Medium)
 *
 * Given a string s and a dictionary of words, return true if s
 * can be segmented into a sequence of one or more dictionary
 * words. The same word may be reused multiple times.
 *
 * Approach: dynamic programming over prefixes. dp[i] means the
 * first i characters of s can be segmented. dp[0] is true (the
 * empty prefix), and dp[i] becomes true when some split point
 * j < i has dp[j] true and s[j..i) is in the dictionary. The
 * inner scan is capped at the longest dictionary word so we
 * never check substrings that cannot possibly match.
 *
 * Time: O(n * L) where L is the longest word length.
 * Space: O(n + total dictionary size).
 */
export function wordBreak(s: string, wordDict: string[]): boolean {
  const words = new Set(wordDict);
  const maxLen = Math.max(...wordDict.map((w) => w.length));
  const dp = new Array<boolean>(s.length + 1).fill(false);
  dp[0] = true;

  for (let i = 1; i <= s.length; i++) {
    const start = Math.max(0, i - maxLen);
    for (let j = start; j < i; j++) {
      if (dp[j] && words.has(s.slice(j, i))) {
        dp[i] = true;
        break;
      }
    }
  }

  return dp[s.length];
}

/**
 * LeetCode 322 — Coin Change (Medium)
 *
 * Given coin denominations (unlimited supply) and an amount, return
 * the fewest coins needed to make the amount, or -1 if impossible.
 *
 * Approach: bottom-up DP. dp[a] is the fewest coins for amount a;
 * each state tries every coin as the last one used. Greedy fails
 * here (e.g. coins [1, 3, 4], amount 6: greedy gives 4+1+1, the
 * optimum is 3+3), so all combinations must be considered.
 *
 * Time: O(amount * coins). Space: O(amount).
 */
export function coinChange(coins: number[], amount: number): number {
  const dp = new Array<number>(amount + 1).fill(Infinity);
  dp[0] = 0;

  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (coin <= a && dp[a - coin] + 1 < dp[a]) {
        dp[a] = dp[a - coin] + 1;
      }
    }
  }

  return dp[amount] === Infinity ? -1 : dp[amount];
}

/**
 * LeetCode 121 — Best Time to Buy and Sell Stock (Easy)
 *
 * Given daily prices, return the maximum profit from one buy followed by
 * one sell. Return 0 if no profit is possible.
 *
 * Approach: one pass tracking the lowest price seen so far and the best
 * profit achievable by selling today (`price - minPrice`).
 *
 * Time: O(n) — one pass. Space: O(1).
 */
export function maxProfit(prices: number[]): number {
  let minPrice = Infinity;
  let bestProfit = 0;
  for (const price of prices) {
    if (price < minPrice) {
      minPrice = price;
    } else if (price - minPrice > bestProfit) {
      bestProfit = price - minPrice;
    }
  }
  return bestProfit;
}

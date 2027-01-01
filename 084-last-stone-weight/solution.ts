/**
 * LeetCode 1046 — Last Stone Weight (Easy)
 *
 * Repeatedly smash the two heaviest stones together: if they
 * weigh the same both are destroyed, otherwise the difference
 * remains. Return the weight of the last stone, or 0 if none.
 *
 * Approach: a binary max-heap always hands us the heaviest
 * stone in O(log n). Pop two, push back the difference when
 * they differ, and repeat until at most one stone is left.
 * TypeScript has no built-in heap, so a small one is included.
 *
 * Time: O(n log n). Space: O(n).
 */
class MaxHeap {
  private data: number[] = [];

  get size(): number {
    return this.data.length;
  }

  push(value: number): void {
    this.data.push(value);
    let i = this.data.length - 1;
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (this.data[parent] >= this.data[i]) break;
      [this.data[parent], this.data[i]] = [this.data[i], this.data[parent]];
      i = parent;
    }
  }

  pop(): number {
    const top = this.data[0];
    const last = this.data.pop()!;
    if (this.data.length > 0) {
      this.data[0] = last;
      let i = 0;
      for (;;) {
        const left = 2 * i + 1;
        const right = left + 1;
        let largest = i;
        if (left < this.data.length && this.data[left] > this.data[largest]) {
          largest = left;
        }
        if (right < this.data.length && this.data[right] > this.data[largest]) {
          largest = right;
        }
        if (largest === i) break;
        [this.data[i], this.data[largest]] = [this.data[largest], this.data[i]];
        i = largest;
      }
    }
    return top;
  }
}

export function lastStoneWeight(stones: number[]): number {
  const heap = new MaxHeap();
  for (const stone of stones) heap.push(stone);

  while (heap.size > 1) {
    const heaviest = heap.pop();
    const second = heap.pop();
    if (heaviest !== second) heap.push(heaviest - second);
  }

  return heap.size === 1 ? heap.pop() : 0;
}

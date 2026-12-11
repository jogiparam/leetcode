/**
 * LeetCode 141 — Linked List Cycle (Easy)
 *
 * Given the head of a linked list, determine if the list has a cycle —
 * a node that can be reached again by continuously following `next`.
 *
 * Approach: Floyd's tortoise and hare. A slow pointer advances one
 * step and a fast pointer two steps; if they ever meet, a cycle exists.
 * If the fast pointer reaches the end, there is no cycle.
 *
 * Time: O(n) — each pointer moves at most a constant number of times
 * per node. Space: O(1) — two pointers.
 */
export interface ListNode {
  val: number;
  next: ListNode | null;
}

export function hasCycle(head: ListNode | null): boolean {
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}

/** Builds a linked list from an array (test helper). */
export function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null;
  let tail: ListNode | null = null;
  for (const val of values) {
    const node: ListNode = { val, next: null };
    if (tail === null) {
      head = node;
    } else {
      tail.next = node;
    }
    tail = node;
  }
  return head;
}

/**
 * Builds a linked list from an array, linking the tail back to the
 * node at `cycleIndex` (`-1` = no cycle, test helper).
 */
export function fromArrayWithCycle(values: number[], cycleIndex: number): ListNode | null {
  const head = fromArray(values);
  if (cycleIndex < 0 || head === null) return head;
  let tail = head;
  let target: ListNode | null = null;
  let i = 0;
  while (tail.next !== null) {
    if (i === cycleIndex) target = tail;
    tail = tail.next;
    i++;
  }
  if (i === cycleIndex) target = tail;
  tail.next = target;
  return head;
}

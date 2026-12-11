/**
 * LeetCode 206 — Reverse Linked List (Easy)
 *
 * Given the head of a singly linked list, reverse the list and return
 * the reversed list.
 *
 * Approach: iterative pointer reversal. Walk the list keeping the
 * previous node; at each step point the current node back at its
 * predecessor, then advance both pointers. When the walk ends, the
 * previous pointer is the new head.
 *
 * Time: O(n) — each node visited once. Space: O(1) — three pointers.
 */
export interface ListNode {
  val: number;
  next: ListNode | null;
}

export function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null;
  let cur = head;
  while (cur !== null) {
    const next = cur.next;
    cur.next = prev;
    prev = cur;
    cur = next;
  }
  return prev;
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

/** Reads a linked list back into an array (test helper). */
export function toArray(head: ListNode | null): number[] {
  const values: number[] = [];
  let node = head;
  while (node !== null) {
    values.push(node.val);
    node = node.next;
  }
  return values;
}

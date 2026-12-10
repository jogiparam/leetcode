/**
 * LeetCode 21 — Merge Two Sorted Lists (Easy)
 *
 * Merge two sorted linked lists into one sorted list, splicing together
 * the nodes of the first two lists.
 *
 * Approach: walk both lists with a dummy head, always attaching the
 * smaller current node, then append whichever list still has nodes.
 *
 * Time: O(n + m) — each node visited once. Space: O(1) — nodes are reused.
 */
export interface ListNode {
  val: number;
  next: ListNode | null;
}

export function mergeTwoLists(
  list1: ListNode | null,
  list2: ListNode | null,
): ListNode | null {
  const dummy: ListNode = { val: 0, next: null };
  let tail = dummy;
  let a = list1;
  let b = list2;
  while (a !== null && b !== null) {
    if (a.val <= b.val) {
      tail.next = a;
      a = a.next;
    } else {
      tail.next = b;
      b = b.next;
    }
    tail = tail.next;
  }
  tail.next = a ?? b;
  return dummy.next;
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

/**
 * LeetCode 19 — Remove Nth Node From End of List (Medium)
 *
 * Given the head of a singly linked list, remove the nth node from
 * the end and return the head.
 *
 * Approach: two pointers with a fixed gap. Advance `fast` n steps
 * ahead of `slow`, then move both until `fast` reaches the last
 * node — `slow` is then just before the node to remove. A dummy
 * node in front of the head makes removing the head itself the
 * same operation as any other removal.
 *
 * Time: O(n). Space: O(1).
 */
export interface ListNode {
  val: number;
  next: ListNode | null;
}

export function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
  const dummy: ListNode = { val: 0, next: head };
  let fast: ListNode | null = dummy;
  let slow: ListNode | null = dummy;

  for (let i = 0; i < n; i++) {
    fast = fast!.next;
  }
  while (fast!.next !== null) {
    fast = fast!.next;
    slow = slow!.next;
  }

  slow!.next = slow!.next!.next;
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

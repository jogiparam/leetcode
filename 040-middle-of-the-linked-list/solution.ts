/**
 * LeetCode 876 — Middle of the Linked List (Easy)
 *
 * Given the head of a singly linked list, return the middle node.
 * If there are two middle nodes, return the second one.
 *
 * Approach: slow/fast pointers. `fast` moves two nodes per step,
 * `slow` one; when `fast` runs off the end, `slow` is at the
 * middle (the second middle for even lengths).
 *
 * Time: O(n). Space: O(1).
 */
export interface ListNode {
  val: number;
  next: ListNode | null;
}

export function middleNode(head: ListNode | null): ListNode | null {
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow!.next;
    fast = fast.next.next;
  }
  return slow;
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

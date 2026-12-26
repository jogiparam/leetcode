/**
 * LeetCode 230 — Kth Smallest Element in a BST (Medium)
 *
 * Given the root of a binary search tree and an integer k,
 * return the kth smallest value in the tree (1-indexed).
 *
 * Approach: an inorder traversal of a BST visits values in
 * ascending order, so walk inorder iteratively with an explicit
 * stack and stop as soon as the kth node is popped — no need to
 * traverse the rest of the tree.
 *
 * Time: O(h + k), where h is the tree height.
 * Space: O(h) for the stack.
 */
export interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

export function kthSmallest(root: TreeNode | null, k: number): number {
  const stack: TreeNode[] = [];
  let node: TreeNode | null = root;
  let remaining = k;

  while (node !== null || stack.length > 0) {
    while (node !== null) {
      stack.push(node);
      node = node.left;
    }
    node = stack.pop()!;
    remaining--;
    if (remaining === 0) return node.val;
    node = node.right;
  }
  throw new Error(`k=${k} is out of range for this tree`);
}

/** Builds a binary tree from a level-order array (`null` = missing child). */
export function fromLevelOrder(values: (number | null)[]): TreeNode | null {
  if (values.length === 0 || values[0] === null) return null;
  const root: TreeNode = { val: values[0], left: null, right: null };
  const queue: TreeNode[] = [root];
  let i = 1;
  while (i < values.length) {
    const node = queue.shift()!;
    if (i < values.length && values[i] !== null) {
      node.left = { val: values[i] as number, left: null, right: null };
      queue.push(node.left);
    }
    i++;
    if (i < values.length && values[i] !== null) {
      node.right = { val: values[i] as number, left: null, right: null };
      queue.push(node.right);
    }
    i++;
  }
  return root;
}

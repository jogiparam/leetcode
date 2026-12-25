/**
 * LeetCode 199 — Binary Tree Right Side View (Medium)
 *
 * Given the root of a binary tree, return the values visible from
 * the right side, ordered top to bottom: the rightmost node at
 * each depth.
 *
 * Approach: breadth-first traversal level by level, recording the
 * last node dequeued at each level.
 *
 * Time: O(n). Space: O(w) for the queue, where w is the widest level.
 */
export interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

export function rightSideView(root: TreeNode | null): number[] {
  if (root === null) return [];
  const view: number[] = [];
  const queue: TreeNode[] = [root];
  while (queue.length > 0) {
    const levelSize = queue.length;
    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift()!;
      if (i === levelSize - 1) view.push(node.val);
      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }
  }
  return view;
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

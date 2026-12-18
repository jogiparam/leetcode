/**
 * LeetCode 543 — Diameter of Binary Tree (Easy)
 *
 * Given the root of a binary tree, return the length (in edges) of
 * the longest path between any two nodes. The path may or may not
 * pass through the root.
 *
 * Approach: one DFS that returns each subtree's height. At every
 * node, the longest path through that node is left height + right
 * height, so track the maximum of that sum while unwinding.
 *
 * Time: O(n). Space: O(h) — the recursion stack.
 */
export interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

export function diameterOfBinaryTree(root: TreeNode | null): number {
  let best = 0;

  function height(node: TreeNode | null): number {
    if (node === null) return 0;
    const left = height(node.left);
    const right = height(node.right);
    best = Math.max(best, left + right);
    return 1 + Math.max(left, right);
  }

  height(root);
  return best;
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

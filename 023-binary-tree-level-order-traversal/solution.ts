/**
 * LeetCode 102 — Binary Tree Level Order Traversal (Medium)
 *
 * Given the root of a binary tree, return the node values level by
 * level, left to right.
 *
 * Approach: breadth-first search with a queue. Snapshot the queue
 * length at the start of each level so exactly that many nodes are
 * drained into the current level's array while their children queue
 * up for the next one. A head index avoids the O(n) cost of shift().
 *
 * Time: O(n). Space: O(n) for the queue in the widest level.
 */
export interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

export function levelOrder(root: TreeNode | null): number[][] {
  if (root === null) return [];

  const result: number[][] = [];
  const queue: TreeNode[] = [root];
  let head = 0;

  while (head < queue.length) {
    const levelSize = queue.length - head;
    const level: number[] = [];

    for (let i = 0; i < levelSize; i++) {
      const node = queue[head++];
      level.push(node.val);
      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }

    result.push(level);
  }

  return result;
}

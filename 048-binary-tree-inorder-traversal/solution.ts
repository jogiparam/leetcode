/**
 * LeetCode 94 — Binary Tree Inorder Traversal (Easy)
 *
 * Given the root of a binary tree, return the inorder traversal of
 * its nodes' values (left subtree, node, right subtree).
 *
 * Approach: iterative DFS with an explicit stack. Walk down the
 * left spine pushing nodes; when there is no left child left, pop
 * a node, record its value, and move to its right child.
 *
 * Time: O(n). Space: O(n) worst case for the stack.
 */
export interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

export function inorderTraversal(root: TreeNode | null): number[] {
  const result: number[] = [];
  const stack: TreeNode[] = [];
  let current = root;

  while (current !== null || stack.length > 0) {
    while (current !== null) {
      stack.push(current);
      current = current.left;
    }
    current = stack.pop()!;
    result.push(current.val);
    current = current.right;
  }

  return result;
}

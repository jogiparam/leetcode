/**
 * LeetCode 207 — Course Schedule (Medium)
 *
 * There are numCourses courses labeled 0..numCourses-1.
 * prerequisites[i] = [a, b] means b must be taken before a.
 * Return true if every course can be finished.
 *
 * Approach: Kahn's topological sort. Build the adjacency list
 * and count each course's indegree (number of prerequisites).
 * Repeatedly take a course with indegree 0, mark it done, and
 * decrement the indegree of the courses that depend on it. If
 * every course gets processed there is no cycle; any course
 * left with indegree > 0 sits on (or downstream of) a cycle.
 *
 * Time: O(V + E). Space: O(V + E).
 */
export function canFinish(
  numCourses: number,
  prerequisites: number[][],
): boolean {
  const dependents: number[][] = Array.from(
    { length: numCourses },
    () => [],
  );
  const indegree = new Array<number>(numCourses).fill(0);

  for (const [course, prereq] of prerequisites) {
    dependents[prereq].push(course);
    indegree[course]++;
  }

  const ready: number[] = [];
  for (let course = 0; course < numCourses; course++) {
    if (indegree[course] === 0) ready.push(course);
  }

  let finished = 0;
  while (ready.length > 0) {
    const course = ready.pop()!;
    finished++;
    for (const next of dependents[course]) {
      indegree[next]--;
      if (indegree[next] === 0) ready.push(next);
    }
  }

  return finished === numCourses;
}

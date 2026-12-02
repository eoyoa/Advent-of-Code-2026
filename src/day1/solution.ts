export function solution(input: number[], reversed = false): number {
  // counting map
  const countingMap: Map<number, number> = new Map();
  for (const i of input) {
    countingMap.set(i, countingMap.getOrInsert(i, 0) + 1);
  }
  // sort entries, get top 3, reduce by multiplication
  // get top k is probably a leetcode thing but idr...
  return [...countingMap.entries()]
    .toSorted((a, b) => (!reversed ? b[1] - a[1] : a[1] - b[1]))
    .map((i) => i[0])
    .slice(0, 3)
    .reduce((acc, curr) => acc * curr);
}

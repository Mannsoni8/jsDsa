function merge(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  let result = [];
  for (let i = 0; i < intervals.length; i++) {
    let curr = intervals[i];
    let prev = result[result.length - 1];
    if (result.length === 0 || prev[1] < curr[0]) result.push(curr);
    else prev[1] = Math.max(prev[1], curr[1]);
  }
  return result;
}

console.log(
  merge([
    [1, 3],
    [2, 6],
    [8, 10],
    [15, 18],
  ]),
);

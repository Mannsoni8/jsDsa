function pairs(k, arr) {
  let set = new Set(arr);
  let count = 0;
  for (let val of arr) {
    if (set.has(val + k)) {
      count++;
    }
  }
  return count;
}

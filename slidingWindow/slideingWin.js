function maxWindowSum(arr, k) {
  let n = arr.length;
  if (n < k) return null;
  let l = 0;
  let h = k;
  let sum = 0;

  for (let i = 0; i < h; i++) {
    sum += arr[i];
  }
  let res = sum;
  while (h < n) {
    res = Math.max(res, sum);
    sum = sum - arr[l];
    sum = sum + arr[h];
    l++;
    h++;
  }

  return res;
}
console.log(maxWindowSum([2, 1, 5, 1, 3, 2], 3));

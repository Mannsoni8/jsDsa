function findMaxAverage(arr, k) {
  let n = arr.length;
  let sum = 0;
  let l = 0,
    h = k;
  for (let i = 0; i < n; i++) {
    sum += arr[i];
  }
  let maxSum = sum;
  while (h < n) {
    sum -= arr[l];
    sum += arr[h];
    l++;
    h++;
  }
  return maxSum / k;
}

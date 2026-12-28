function minWindowSum(arr, k) {
  let n = arr.length;
  let sum = 0;
  for (let i = 0; i < k; i++) {
    sum += arr[i];
  }
  let minSum = sum;
  for (let i = k; i < n; i++) {
    sum += arr[i];
    sum -= arr[i - k];
    minSum = Math.min(minSum, sum);
  }
  return minSum;
}

function countSubarrays(arr, k, target) {
  let n = arr.length;
  let sum = 0;
  let count = 0;

  // Invalid window size
  if (k <= 0 || k > n) return 0;

  // First window ka sum
  for (let i = 0; i < k; i++) {
    sum += arr[i];
  }

  // First window check karo
  if (sum === target) {
    count++;
  }

  // Remaining windows
  for (let i = k; i < n; i++) {
    sum += arr[i]; // Incoming element
    sum -= arr[i - k]; // Outgoing element

    // Target match hua?
    if (sum === target) {
      count++;
    }
  }

  return count;
}

console.log(countSubarrays([1, 2, 3, 2, 1], 2, 5));

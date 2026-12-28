let sum = 0;

// First window
for (let i = 0; i < k; i++) {
  sum += arr[i];
}

// First window ka result calculate karo

// Remaining windows
for (let i = k; i < arr.length; i++) {
  sum += arr[i];
  sum -= arr[i - k];

  // Question ke according result update karo
}

function subarraySum(arr, k) {
  let map = new Map();

  let sum = 0;
  let count = 0;

  // Empty prefix ka sum 0 ek baar exist karta hai
  map.set(0, 1);

  for (let num of arr) {
    // Running sum calculate karo
    sum += num;

    // Required previous prefix sum
    let required = sum - k;

    // Check karo required sum pehle aaya hai?
    if (map.has(required)) {
      count += map.get(required);
    }

    // Current sum ki frequency update karo
    map.set(sum, (map.get(sum) || 0) + 1);
  }

  return count;
}

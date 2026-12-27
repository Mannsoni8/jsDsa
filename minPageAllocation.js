function findPage(arr, k) {
  if (k > arr.length || k <= 0) return -1;

  let first = -Infinity;
  let last = 0;
  let ans = -1;

  for (let i = 0; i < arr.length; i++) {
    first = Math.max(arr[i], first);
    last += arr[i];
  }

  while (first <= last) {
    let mid = Math.floor((first + last) / 2);

    if (isValid(arr, mid, k)) {
      ans = mid;
      last = mid - 1;
    } else {
      first = mid + 1;
    }
  }

  return ans;
}

function isValid(arr, upper, k) {
  let sum = 0;
  let count = 1;

  for (let i = 0; i < arr.length; i++) {
    if (sum + arr[i] > upper) {
      count++;
      sum = arr[i];

      if (count > k) return false;
    } else {
      sum += arr[i];
    }
  }

  return true;
}

let arr = [10, 20, 30, 40];
let k = 2;

console.log(findPage(arr, k));

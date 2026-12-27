// function maxSubArray(arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4]) {
//   let current = arr[0];
//   let best = arr[0];

//   for (let i = 1; i < arr.length; i++) {
//     current = Math.max(arr[i], current + arr[i]);
//     best = Math.max(best, current);
//   }
//   return best;
// }

// console.log(maxSubArray());

function maxSubArray(arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4]) {
  let current = arr[0];
  let best = arr[0];

  let start = 0;
  let end = 0;
  let tempStart = 0;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > current + arr[i]) {
      current = arr[i];
      tempStart = i;
    } else {
      current += arr[i];
    }

    if (current > best) {
      best = current;
      start = tempStart;
      end = i;
    }
  }

  return {
    maxSum: best,
    subArray: arr.slice(start, end + 1),
  };
}

console.log(maxSubArray());

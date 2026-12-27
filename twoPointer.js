let arr = [1, 2, 3, 4, 6, 8, 9];
let target = 10;

function pairSum(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    let sum = arr[left] + arr[right];

    if (sum === target) {
      return true;
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }
  return false;
}
console.log(pairSum(arr, target));

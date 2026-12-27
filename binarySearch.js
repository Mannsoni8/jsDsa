let arr = [1, 2, 3, 4, 53];

let n = arr.length;
let s = 0;
let e = n - 1;
let t = 4;
let index = -1;

while (s <= e) {
  let mid = Math.floor((s + e) / 2);

  if (arr[mid] === t) {
    index = mid;
    break;
  } else if (arr[mid] < t) {
    s = mid + 1;
  } else {
    e = mid - 1;
  }
}

console.log(index);

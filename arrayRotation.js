//Rotate left by 1
// let arr = [2, 3, 1, 4, 6, 43];
// let l = arr[0];

// for (let i = 1; i < arr.length; i++) {
//   arr[i - 1] = arr[i];
// }
// arr[arr.length - 1] = l;

// console.log(arr);

//rotate right

let arr = [2, 3, 1, 4, 6, 43];
let k = 1;

for (let j = 1; j <= k; j++) {
  let temp = arr[0];
  for (let i = 1; i < arr.length; i++) {
    arr[i - 1] = arr[i];
  }
  arr[arr.length - 1] = temp;
}

console.log(arr);

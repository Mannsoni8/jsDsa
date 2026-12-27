// let arr=new Array(3).fill(1)
// arr.shift(2)
// console.log(arr.slice(0,1))
// console.log(arr)

// let arr = [1,2,3,4,5]
// let sum = 0
// for(let i=0;i<arr.length;i++){
//     sum+=arr[i]
// }
// console.log(sum)

let arr = [30, 90, 20, 14, 60];
let max = arr[0];
let s_max = arr[0];
for (let i = 1; i < arr.length; i++) {
  // max = Math.max(max,arr[i])
  if (arr[i] > max) {
    s_max = max;
    max = arr[i];
  } else if (arr[i] > s_max && arr[i] !== max) {
    s_max = arr[i];
  }
}
console.log(max);
console.log(s_max);

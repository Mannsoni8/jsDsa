let arr = [4, 2, 6, 3, 1, 7, 5];
const n = arr.length;

for (let i = 0; i < n; i++) {
  let key = arr[i];
  let j = i - 1;

  while (j >= 0 && arr[j] > key) {
    arr[j + 1] = arr[j];
    j--;
  }

  arr[j + 1] = key;
}
console.log(arr);

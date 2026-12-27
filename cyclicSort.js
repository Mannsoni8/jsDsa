function cyclicSort(arr) {
  let i = 0;
  while (i < arr.length) {
    let cIdx = arr[i] - 1;
    if (arr[i] != arr[cIdx]) {
      swap(arr, i, cIdx);
    } else {
      i++;
    }
  }
}

function swap(arr, i, j) {
  let temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
}

let arr = [2, 5, 1, 6, 3, 7, 4];
cyclicSort(arr, 0, arr.length - 1);
console.log(arr);

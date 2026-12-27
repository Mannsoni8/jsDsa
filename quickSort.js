function findPartition(arr, f, l) {
  let i = f - 1,
    j = f,
    pivot = arr[l];

  while (j < l) {
    if (arr[j] <= pivot) {
      i++;
      swap(arr, i, j);
    }
    j++;
  }
  i++;
  swap(arr, i, j);
  return i;
}

function swap(arr, i, j) {
  let temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
}

function quickSort(arr, f, l) {
  if (f >= l) return;
  let pIdx = findPartition(arr, f, l);
  quickSort(arr, f, pIdx - 1);
  quickSort(arr, pIdx + 1, l);
}

let arr = [23, 1, 41, 2, 23, 14, 990];
quickSort(arr, 0, arr.length - 1);
console.log(arr);

let arr = [12, 35, 1, 10, 34, 1];
let lar = arr[0];

for (let i = 1; i < arr.length; i++) {
  if (arr[i] > lar) {
    lar = arr[i];
  }
}
console.log(lar);

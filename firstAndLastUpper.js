let s = "hello bhai kya haal chal";
let arr = s.split(" ");
let ans = "";
for (let i = 0; i < arr.length; i++) {
  let word = arr[i];
  let first = word.charAt(0).toUpperCase();
  let mid = word.substring(1, word.length - 1);
  let end = word.charAt(word.length - 1).toUpperCase();

  ans = ans + (first + mid + end) + " ";
}

console.log(ans);

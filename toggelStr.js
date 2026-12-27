let str = "abcDEF";
let n = str.length;
let ans = "";

for (let i = 0; i < n; i++) {
  let ch = str.charCodeAt(i);
  if (ch >= 65 && ch <= 90) {
    ans = ans + String.fromCharCode(ch + 32);
  } else {
    ans = ans + String.fromCharCode(ch - 32);
  }
}
console.log(ans)
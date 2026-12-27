let arr = [12, 35, 1, 10, 34, 1];
let map = new Map()

for(let num of arr){
    map.set(num,(map.get(num) || 0)+1)
}

// console.log(map)
console.log(Object.fromEntries(map));
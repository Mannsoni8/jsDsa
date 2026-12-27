// let arr = [1,1,0,0,1,0,1,1,0]
// let i=0,j=0
// while(i<arr.length){
//     if(arr[i]===0){
//         let temp = arr[i]
//         arr[i] = arr[j]
//         arr[j] = temp
//         j++
//     }
//     i++
// }

// console.log(arr)

// -ve left side

let arr = [-1,3,1,-3,-5,-2]
let i=0,j=0

while(i<arr.length){
    if(arr[i]<0){
        let temp = arr[i]
        arr[i] = arr[j]
        arr[j] = temp
        j++
    }
    i++
}
console.log(arr)
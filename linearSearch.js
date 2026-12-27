let arr = [2,31,44,21,35,9]
let target = 31
let index = -1
for(let i=0;i<arr.length;i++){
    if(arr[i]===target){
        index = i
        break
    }
}
console.log(index==-1?"not found":"found at "+ index +" index")
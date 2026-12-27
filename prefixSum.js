let arr = [2, 4, 6, 8, 10]

function prefixSum(arr){
    let prefix = [0]

    for(let i=0;i<arr.length;i++){
        prefix.push(prefix[i] + arr[i])
    }
    return prefix
}
let prefix = prefixSum(arr)
function rangeSum(left,right){
    return prefix[right+1]-prefix[left]
}

console.log(rangeSum(1,3))
const arr = [2,1,5,1,3,2]
const k = 3

function maxSubArraySum(arr,k){
    if(k<=0||k>arr.length) return null

    let windowSum = 0

    for(let i=0;i<k;i++){
        windowSum+=arr[i]
    }

    let maxSum
}

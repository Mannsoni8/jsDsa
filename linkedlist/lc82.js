let dummy = new ListNode(0)
let itr = dum , curr = head.next

while(curr!=null){
    let flag = true
    while(curr!=null && itr.next.val=curr.val){
        flag = true
        curr = curr.next
    }
    if(flag) itr.next = curr
    else itr = itr.next
    if(curr!=null) curr = curr.next
}

return dummy.next
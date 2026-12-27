class Node {
  constructor(val) {
    this.data = val;
    this.next = null;
  }
}

class LL {
  constructor() {
    this.head = null;
    this.size = 0;
  }
  insertAtFirst(val) {
    this.size++;
    let newNode = new Node(val);

    if (this.head === null) {
      this.head = newNode;
      return;
    }
    newNode.next = this.head;
    this.head = newNode;
  }

  reverseList(head) {
    let prev = null;
    let curr = head;

    while (curr != null) {
      let next = curr.next;
      curr.next = prev;
      prev = curr;
      curr = next;
    }
    this.head = prev;

    return this.head;
  }
  printLL(head) {
    if (head === null) {
      console.log("Empty LL");
      return;
    }
    let temp = head;

    while (temp != null) {
      process.stdout.write(temp.data + "->");
      temp = temp.next;
    }
    console.log("null");
  }
}

let obj = new LL();

obj.insertAtFirst(10);
obj.insertAtFirst(20);
obj.insertAtFirst(30);
obj.insertAtFirst(40);

console.log("Before Reverse:");
obj.printLL(obj.head);

obj.reverseList(obj.head);

console.log("After Reverse:");
obj.printLL(obj.head);

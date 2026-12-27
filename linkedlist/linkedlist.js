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
  insertAtLast(val) {
    this.size++;
    let newNode = new Node(val);
    if (this.head === null) {
      this.head = newNode;
      return;
    }
    let temp = this.head;

    while (temp.next != null) {
      temp = temp.next;
    }
    temp.next = newNode;
  }

  deleteAtFirst() {
    if (this.head === null) {
      console.log("Empty LL");
      return;
    }
    this.size--;
    let temp = this.head;
    while (temp.next.next != null) {
      temp = temp.next;
    }
    temp.next = null;
  }

  deleteAtLast() {
    if (this.head === null) {
      console.log("Empty LL");
      return;
    }
    this.size--;
    this.head = this.head.next;
  }

  insertAtPos(val, pos) {
    this.size++;
    let newNode = new Node(val);

    if (pos <= 0 || pos > this.size + 1) {
      console.log("not possible");
      return;
    }
    let temp = this.head;

    for (let i = 1; i < pos - 1; i++) {
      temp = temp.next;
    }

    newNode.next = temp.next;
    temp.next = newNode;
  }

  deleteAtPos(pos) {
    if (pos <= 0 || pos > this.size) {
      console.log("not possible");
      return;
    }

    let temp = this.head;
    for (let i = 1; i < pos - 1; i++) {
      temp = temp.next;
    }
    temp.next = temp.next.next;
    this.size--;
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
obj.printLL(obj.head);
obj.insertAtLast(100);
obj.insertAtLast(102);
obj.printLL(obj.head);
obj.deleteAtFirst();
obj.printLL(obj.head);
obj.deleteAtLast();
obj.printLL(obj.head);
obj.insertAtPos(50, 2);
obj.printLL(obj.head);
obj.deleteAtPos(5);
obj.printLL(obj.head);

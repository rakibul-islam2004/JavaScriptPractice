class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }
  _leadingNode(index){
    let count = 0;
    let currentNode = this.head;
    while(count !== index){
      currentNode = currentNode.next;
      count++;
    }
    return currentNode;
  }
  append(value) {
    const newNode = new Node(value);

    // if Linked List is empty
    if (this.head === null) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      // if Linked List is not empty
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.length++;
    return this;
  }
  prepend(value) {
    const newNode = new Node(value);

    // if Linked List is empty
    if (this.head === null) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      // if Linked List is not empty
      newNode.next = this.head;
      this.head = newNode;
    }

    this.length++;
    return this;
  }

  insert(index, value) {

    // checking valid index
    if(index<0 || index > this.length)
    // if insert in 0 index
    if (index === 0) {
      return this.prepend(value);
    }
    // if insert in last index
    if(index === this.length){
      return this.append(value)
    }

    // if the insert in middle 
    const newNode = new Node(value);
    const leadingNode = this._leadingNode(index - 1);
    const holdingNode = leadingNode.next;
    leadingNode.next = newNode;
    newNode.next = holdingNode;
    this.length++;
    return this;

  }

  remove(index) {
    // if remove index 0
    if(index === 0){
      const removedItem = this.head.value;
      this.head = this.head.next;
      if(this.length == 1){
        this.tail = null;
      }
      this.length--;
      return removedItem;
    }

    const leadingNode = this._leadingNode(index - 1);
    const nodeToRemove = leadingNode.next;
    leadingNode.next = nodeToRemove.next;

    if(nodeToRemove.next === null){
      this.tail = leadingNode;
    }

    this.length--;
    return nodeToRemove.value;
  }
  print() {
    let currentNode = this.head;
    const arr = [];
    while (currentNode !== null) {
      arr.push(currentNode.value);
      currentNode = currentNode.next;
    }
    console.log(arr.join(" --> "), "--> null");
  }
}

const linkedList = new LinkedList();

linkedList.append(10);
linkedList.append(20);
linkedList.append(30);
linkedList.insert(1,12)
linkedList.prepend(11)
linkedList.remove(4);
linkedList.print();

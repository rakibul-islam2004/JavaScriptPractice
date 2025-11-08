class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class Queue {
  constructor() {
    this.first = null;
    this.last = null;
    this.length = 0;
  }
  peek(){
    return this.first ? this.first.value : undefined;
  }

  enqueue(value) {
    const newNode = new Node(value);

    if (this.isEmpty()) {
      this.first = newNode;
      this.last = newNode;
    } else {
      this.last.next = newNode;
      this.last = newNode;
    }
    this.length++;
    return this;
  }

  dequeue(){
    if(this.isEmpty()){
        return undefined;
    }
    this.first = this.first.next;
    this.length--;
  }

  size(){
    return this.length;
  }

  isEmpty() {
    return this.length === 0;
  }

    print() {
    let currentNode = this.first;
    const arr = [];
    while (currentNode !== null) {
      arr.push(currentNode.value);
      currentNode = currentNode.next;
    }
    console.log(arr.join(" --> "), "--> null");
  }
}

const queue = new Queue();
queue.enqueue(32);
queue.enqueue(33);
queue.enqueue(34);
queue.enqueue(35);
queue.print();
queue.dequeue();
queue.print();

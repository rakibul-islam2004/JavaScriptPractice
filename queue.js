class Queue {
  constructor() {
    this.items = [];
  }

  enqueue(item) {
    this.items.push(item);
  }
  dequeue() {
    if (this.isEmpty()) {
      return undefined;
    }
    return this.items.shift();
  }
  peek() {
    return this.items[0];
  }
  isEmpty() {
    return this.items.length === 0;
  }
  print() {
    console.log("Start Queue -->" + this.items.join("-->"), "--> End");
  }
}

const queue = new Queue;
queue.enqueue(10);
queue.enqueue(30);
console.log(queue)
queue.enqueue(20);
queue.print()
queue.enqueue(18);
console.log(queue.peek());
queue.dequeue();
queue.print();

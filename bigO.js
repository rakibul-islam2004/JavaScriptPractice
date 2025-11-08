// // // array
// // let numbers = [1, 2, 3, 4, 5,6];
// // // object
// // let obj = { a: 1, b: 2, c: 3, d: 4, e: 5 };


// // // for
// // // for
// // console.time('sum')
// // let total = 0;
// // for (let i = 0; i < numbers.length; i++) {
// //   total += numbers[i];
// // }
// // console.log(total)
// // console.timeEnd('sum')

// // // reduce
// // console.time('sumR')
// // let sum = numbers.reduce((a,c) => a+c,1)
// // console.log(sum);
// console.timeEnd('sumR')
// let arr = ["apple", "banana", "orange", "grape", "mango","apple","mango","pineapple"];

// let startT = performance.now()
// arr = Array.from(new Set(arr))
// console.log(arr)
// let endT = performance.now()
// console.log(`Execution Time (using set): ${endT-startT} ms`)

// arr = ["apple", "banana", "orange", "grape", "mango","apple","mango","pineapple"];
// startT = performance.now();
// let newArray = [];
// arr.forEach(e => {
//     newArray.includes(e) || newArray.push(e);
// })
// arr = [...newArray]
// console.log(arr)
// endT = performance.now()
// console.log(`Execution Time (without set) ${endT-startT} ms`)

let arr = [];
for (let i = 0; i < 100000; i++) {
  arr.push("item" + (i % 1000)); // add duplicates
}

console.time("set");
Array.from(new Set(arr));
console.log(arr);
console.timeEnd("set");

console.time("manual");
let newArr = [];
arr.forEach(e => {
  newArr.includes(e) || newArr.push(e);
});
console.log(newArr);
console.timeEnd("manual");

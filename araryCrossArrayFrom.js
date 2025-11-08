// Sorting
const fruits = ["Banana", "apple", "Cherry", "date"];
fruits.sort((a,b)=>a.localeCompare(b))
console.log(fruits)

// Flatting
const tagsFromPosts = [
  ["javascript", "react", "css"],
  ["node", "express"],
  ["css", "html", "react"],
];
const filterTags = [... new Set(tagsFromPosts.flat())] 
console.log(filterTags)

// Cross matching
const currentUserRoles = ["user", "editor", "admin"];
const featureAccessRoles = ["admin", "manager"];

const canAccess = currentUserRoles.some((role)=>featureAccessRoles.includes(role))
console.log(canAccess)

// Array.from()
const arr = Array.from({length:5}).fill(0)
console.log(arr)

const dyArray = Array.from({length:5},(_,i)=> i)
console.log(dyArray)

const range = (start,end, step) =>{
  return Array.from({length: Math.ceil((end-start)/step)},(_,i)=>start+i*step)
}

console.log(range(2,3,.2))


//* Denormalizing Data (Client-Side "Join")

// Scenario: You have an array of users and a separate array of posts.
// You want to create a new array of users where each user object contains a posts array of their own posts.

//? input
const users = [
  { id: 101, name: "Alice" },
  { id: 102, name: "Bob" },
  { id: 103, name: "Charlie" },
];

const posts = [
  { id: 1, userId: 102, title: "My first post" },
  { id: 2, userId: 101, title: "React Hooks" },
  { id: 3, userId: 101, title: "Data Structures" },
  { id: 4, userId: 103, title: "CSS is fun" },
  { id: 5, userId: 102, title: "Node.js streams" },
];

//? output
// [
//   { id: 101, name: 'Alice', posts: [ { id: 2, ... }, { id: 3, ... } ] },
//   { id: 102, name: 'Bob', posts: [ { id: 1, ... }, { id: 5, ... } ] },
//   { id: 103, name: 'Charlie', posts: [ { id: 4, ... } ] }
// ]

//Todo 1. Lookup table for postsByUserId;
//Todo 2. map users + posts: postsByUserId.id

const postsByUserId = posts.reduce((lookup,post) => {
  const {userId} = post;
  if(!lookup[userId]){
    lookup[userId] = [];
  }
  lookup[userId].push(post)
  return lookup;
},{})
console.log(postsByUserId)

const postByUser = users.map((user) => {
  const {id} = user;
  return{
    ...user,
    posts: postsByUserId[id]
  }
})
console.log(JSON.stringify(postByUser));

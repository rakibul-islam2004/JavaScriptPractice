// Count subtotal

const cartItems = [
  { id: "p-001", name: "Daraz Laptop Bag", price: 1500, quantity: 1 },
  { id: "p-002", name: "Walton USB-C Cable", price: 350, quantity: 2 },
  { id: "p-003", name: "Aarong Kurta", price: 2200, quantity: 1 },
];

//Todo 1. using reduce method
//Todo 2. callback function, initialize acc=subTotal=0
//Todo 3. Return subtotal + item.price

const subTotal = cartItems.reduce((subTotal,item) => {
    return subTotal+item.price;
},0)
console.log(subTotal)

// Find best scorer

const players = [
  { name: "Jamal Bhuyan", score: 88 },
  { name: "Shekh Morsalin", score: 81 },
  { name: "Rakib Hossain", score: 95 },
  { name: "Topu Barman", score: 91 },
  { name: "Sohel Rana", score: 72 },
];

//Todo 1. using reduce method
//Todo 2. (bestPlayer,player) => { } , player.[0]
//Todo 3. (bestPlayer.score < player.score)? player : bestPlayer

const bestPlayer = players.reduce((bestPlayer,player) => {
    return (bestPlayer.score < player.score)?player:bestPlayer;
},players[0])

console.log(bestPlayer)
//* Grouping and Aggregating Data

// Scenario: You have a flat array of sales data, and you need to group the sales by category,
// calculating the total revenue and the number of items sold for each.

const sales = [
  { category: "Electronics", item: "Laptop", price: 1200, quantity: 1 },
  { category: "Books", item: "JS Basics", price: 30, quantity: 2 },
  { category: "Electronics", item: "Mouse", price: 25, quantity: 2 },
  { category: "Home", item: "Chair", price: 150, quantity: 1 },
  { category: "Books", item: "React Deep Dive", price: 50, quantity: 1 },
  { category: "Electronics", item: "Keyboard", price: 80, quantity: 1 },
];

//? Output
// {
//   Electronics: {
//     totalRevenue: 1330,
//     itemCount: 4,
//   },
//   Books: {
//     totalRevenue: 110,
//     itemCount: 3,
//   },
//   Home: {
//     totalRevenue: 150,
//     itemCount: 1,
//   },
// };

//Todo 1. using reduce , initial value should be an empty object
//Todo 2. adding property with obj.product[category] = { totalRevenue : (totalRevenue || 0) + product.price * product.quantity, itemCount : (itemCount || 0) + product.quantity}
//Todo 3. finally return obj

const result = sales.reduce((obj,product) => {
  // obj[product.category] = { totalRevenue: (obj[product.category]?.totalRevenue || 0) + product.price * product.quantity , itemCount: (obj[product.category]?.itemCount || 0) +  product.quantity}
  const {category,price,quantity} = product;
  if(!obj[category]){
    obj[category] = {
      totalRevenue : 0,
      itemCount : 0
    }
  }
  obj[category].totalRevenue += price*quantity;
  obj[category].itemCount += quantity;

  return obj;
},{})
console.log(result);

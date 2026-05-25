// new modern way of writing loop
const numbers = [1, 2, 3, 4, 5];

//map transforms every item into something new
const doubled = numbers.map(num => num * 2)
console.log(doubled) // [2, 4, 6, 8, 10]

// FILTER — keep only items that pass the test
const evenNumbers = numbers.filter(num => num % 2 === 0)
console.log(evenNumbers) // [2, 4]

// REDUCE — collapse the whole array into one value
const total = numbers.reduce((sum, num) => sum + num, 0)
console.log(total) // 15


// Real world example — a list of products
const products = [
  { name: "Laptop", price: 500000, inStock: true },
  { name: "Phone", price: 150000, inStock: false },
  { name: "Headphones", price: 25000, inStock: true },
  { name: "Tablet", price: 200000, inStock: true },
  { name: "Keyboard", price: 15000, inStock: false },
]

// Get only products that are in stock
const available = products.filter(product => product.inStock === true)
console.log("In stock:", available)

// Get just the names of available products
const availableNames = available.map(product => product.name)
console.log("Available products:", availableNames)

// Get the total value of all products
const totalValue = products.reduce((sum, product) => sum + product.price, 0)
console.log("Total inventory value: ₦" + totalValue.toLocaleString())

//get products that costs over 100,000
const productsOverHundredk = products.filter(product => product.price > 100000)
console.log("Products over 100k:", productsOverHundredk)

//get array of just prices
const prices = products.map(product => product.price)
console.log("Prices:", prices)

//old prices of instock products
// Step 1: filter keeps only inStock items
// Step 2: reduce adds up their prices
const inStockTotal = products
  .filter(product => product.inStock === true)
  .reduce((sum, product) => sum + product.price, 0)

console.log("Total value of in stock products: ₦" + inStockTotal.toLocaleString())
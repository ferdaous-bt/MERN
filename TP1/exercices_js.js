const products = [
  { name: 'Keyboard', price: 45 },
  { name: 'Monitor', price: 320 },
  { name: 'Mouse', price: 25 }
];

const { name, price } = products[0];
console.log(name, price);

const mouse = products.find((product) => product.name === 'Mouse');
console.log(mouse.price);

const affordableProducts = products.filter((product) => product.price < 100);
console.log(affordableProducts);

const withDiscount = (originalPrice) => originalPrice * 0.9;
console.log(withDiscount(320));

const names = products.map(product => product.name);
console.log(names);

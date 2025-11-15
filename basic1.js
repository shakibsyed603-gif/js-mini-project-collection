const name = "Syed";
let score = 0;
const items = ["apple", "banana", "cherry"];

function greet(person) {
  return `Hello, ${person}!`;
}

for (let i = 0; i < items.length; i++) {
  score += i;
  console.log(i, items[i]);
}

console.log(greet(name), "Score:", score);

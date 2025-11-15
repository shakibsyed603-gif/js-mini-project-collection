// calc.js
const [,, op, a, b] = process.argv;

const x = Number(a);
const y = Number(b);

if (op === "add") console.log(x + y);
else if (op === "sub") console.log(x - y);
else if (op === "mul") console.log(x * y);
else if (op === "div") {
  if (y === 0) console.log("Cannot divide by zero");
  else console.log(x / y);
} else {
  console.log("Usage: node calc.js add|sub|mul|div num1 num2");
}

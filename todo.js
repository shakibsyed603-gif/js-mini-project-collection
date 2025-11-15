// todo.js
const fs = require("fs");

// File to store tasks
const FILE = "tasks.json";

// Load existing tasks or start empty
let tasks = [];
if (fs.existsSync(FILE)) {
  tasks = JSON.parse(fs.readFileSync(FILE));
}

// Commands
const [,, cmd, ...args] = process.argv;

if (cmd === "add") {
  const task = args.join(" ");
  tasks.push(task);
  console.log("Added:", task);
} 
else if (cmd === "list") {
  console.log("Your Tasks:");
  tasks.forEach((t, i) => console.log(`${i + 1}. ${t}`));
} 
else if (cmd === "remove") {
  const index = Number(args[0]) - 1;
  if (tasks[index]) {
    console.log("Removed:", tasks[index]);
    tasks.splice(index, 1);
  } else {
    console.log("Task not found.");
  }
} 
else {
  console.log("Usage:");
  console.log("  node todo.js add <task>");
  console.log("  node todo.js list");
  console.log("  node todo.js remove <taskNumber>");
}

// Save tasks back to file
fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2));

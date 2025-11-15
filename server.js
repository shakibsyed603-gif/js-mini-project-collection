// server.js
const http = require('http');
const port =5170;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello from your first Node.js server!\n');
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

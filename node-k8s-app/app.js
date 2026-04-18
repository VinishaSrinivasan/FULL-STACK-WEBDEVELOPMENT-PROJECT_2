const http = require("http");

const server = http.createServer((req, res) => {
  let start = Date.now();

  // fake CPU load endpoint (for scaling test)
  if (req.url === "/heavy") {
    for (let i = 0; i < 1e8; i++) {}
  }

  res.end(`Handled by PID: ${process.pid} | Time: ${Date.now() - start}ms`);
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
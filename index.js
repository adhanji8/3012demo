const http = require("node:http");

const app = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html");
  res.end("<h1>My website!</h1>");
});

app.listen(8080, () => {
  console.log("Server is running...");
});

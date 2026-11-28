const http = require("http");

const server = http.createServer((req, res) => {
  console.log("server Requests on");
  console.log(req.url);
  console.log(req.method);
//   plain text response 
//   res.setHeader("Content-Type", "text/plain");
//   res.write("Thirunavukkrasu you learn Mern Stack");
//   res.write("\n learn must \n");
//   res.end();

// html response method
res.setHeader('content-type','text/html');
res.write('<head rel="script"> </head>')
res.write('<h1>Hello Thiru</h1>')
res.end()



});
server.listen(7000, "localhost", () => console.log("server is listening"));

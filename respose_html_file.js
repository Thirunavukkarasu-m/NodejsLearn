let fs = require("fs");
let http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-type", "text/html");
  console.log(req.url);
  let path = "./docs/"

  if(req.url=='/'){
    path+='home.html'
  }
  else if(req.url=='/home'){

    res.statusCode=301;
    res.setHeader('location','/')
    res.end()

  }
  else if(req.url=='/about'){
    path+='/about.html'
  }
  else if(req.url=='/response'){
    path+='/response.html'
  }
  else{
    path+='/404.html'
    res.statusCode=404;
  }
  
  
  
  fs.readFile(path, (err, data) => {
    if (err) {
      console.log(err);
      res.end();
    } else res.write(data);
    res.end();
  });
});

server.listen(1234, "localhost", () => {
  console.log("server is listenig ");
});

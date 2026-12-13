const http = require('http')

const server = http.createServer((req, res) => {
  if(req.url === "/"){
    res.end("home pagge")
  }
  if(req.url === "/about"){
    res.end("about pagge")
  }
  if(req.url === "/contect"){
    res.end("contect pagge")
  }
  else{
    res.end(`
      <h1>page not found</h1>
      <a href="/">move to home page</a>
      `)
  }
})
server.listen(5000, () => {
    console.log("Server is working at http://localhost:5000 ");
});
server.on("error", (err) => {
    console.log("Server is not working:", err.message);
});
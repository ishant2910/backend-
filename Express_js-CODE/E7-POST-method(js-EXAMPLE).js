const express = require('express');
const app = express();

app.use(express.static('./method-public'));

app.use(express.json());

app.get("/api/people", (req, res) => {
    res.send("People API working!");
});

app.post('/api/people', (req, res) => {
    console.log(req.body);
    // res.json({"message":"gesitration successful..."})
    res.send("registration successful...")
})

app.listen(5000, () => {
    console.log("Server listening on port 5000 http://localhost:5000 ..............");
})

//type http://localhost:5000/index.html to run
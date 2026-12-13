const express = require('express');
const app = express();

app.use(express.static('./method-public'));
//parse form data
app.use(express.urlencoded({ extended : false }))

app.get('/api/people', (req, res) => {
    res.send('about');
})

app.post('/login', (req, res) => {
    const {name} = req.body;
    if(name){
        return res.status(200).send(`Welcome ${name}`)
    }
    res.status(401).send('please enter name');
})

app.listen(5000, () => {
    console.log("Server listening on port 5000 http://localhost:5000 ..............");
})

//type http://localhost:5000/index.html to run
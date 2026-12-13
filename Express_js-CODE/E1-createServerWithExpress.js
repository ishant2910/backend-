const express = require('express');
const app = express();

app.get('/', (req, res) => {
    console.log("user git the resources");
    res.status(200).send('home page');
})
app.get('/about', (req, res) => {
    res.status(200).send('about page');
})
app.use((req, res) => {
    res.status(404).send('<h1>resource not found</h1>');
})
app.listen(5000, ()=>{
    console.log('sever is listening in port 5000 http://localhost:5000');
})

// app.get
// app.post 
// app.put 
// app.delete 
// app.all 
// app.use 
// app.listen
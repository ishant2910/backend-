const express = require('express');
const {products} = require('./E3-jsonData.js')

const app = express();

app.get('/api/products/', (req, res) => {
    const newProduct = products.map((product) => {
        const {id, name, image} = product;
        return {id, name, image};
    })
    res.json(newProduct);
})

app.get('/api/products/1', (req, res) => {
    const singleProduct = products.find((product) => product.id === 1)
    res.json(singleProduct);
})

app.use((req, res) => {
    res.status(404).send('<h1>resource not found</h1>');
})

app.listen(5000, () => {
    console.log("Server listening on port 5000 http://localhost:5000");
})
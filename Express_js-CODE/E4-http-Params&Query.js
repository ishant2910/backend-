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

app.get('/api/products/:productID', (req, res) => {
    // console.log("REQ IS..........."  , req);
    console.log("REQ.PARAMS......." , req.params);
    //                URL                       OUTPUT of console.log(req.params)
    // http://localhost:5000/api/products/1     [Object: null prototype] { productID: '1' }
    const { productID } = req.params;
    const singleProduct = products.find((product) => product.id === Number(productID))
    if(!singleProduct){
        return res.status(404).send('product does not exist');
    }
    return res.json(singleProduct);

})

app.get('/api/products/:productID/reviwe/:reviweID', (req,res) => {
    console.log(req.params);
    res.send('hello world');
})


app.get('/api/v1/query', (req ,res) => {
    console.log(req.query);
    const { search, limit} = req.query;
    let sortedProducts =  [...products];
    if(search){
        sortedProducts = sortedProducts.filter((products) => {
            return products.name.startsWith(search);
        })
    }
    if(limit){
        sortedProducts = sortedProducts.slice(0, Number(limit))
    }
    if(sortedProducts.length < 1){
        res.status(200).json([{ success : true }, { data : [] }])
    }
    res.status(200).json(sortedProducts);

})

// URL                                                       OUTPUT OF console.log(req.query)
// http://localhost:5000/api/v1/query?search=a               [Object: null prototype] { search: 'a' }
// http://localhost:5000/api/v1/query?limit=1                [Object: null prototype] { limit: '1' }
// http://localhost:5000/api/v1/query?search=a&limit=1       [Object: null prototype] { search: 'a', limit: '1' }

app.use((req, res) => {
    res.status(404).send('<h1>resource not found</h1>');
})

app.listen(5000, () => {
    console.log("Server listening on port 5000 http://localhost:5000");

})










// JavaScript mein mainly ye conversions bahut useful hain.

// 1. String to Number
// Number() ka use string ko number mein convert karne ke liye hota hai.
// let price = "100";
// let newPrice = Number(price);
// console.log(newPrice);        // 100
// console.log(typeof newPrice); // number


// 2. Number to String
// String() number ko string mein convert karta hai.
// let age = 25;
// let newAge = String(age);
// console.log(newAge);        // "25"
// console.log(typeof newAge); // string


// 3. String to Integer
// parseInt() string se integer number nikalta hai.
// let value = "100.50";
// let result = parseInt(value);
// console.log(result); // 100


// 4. String to Decimal
// parseFloat() decimal number convert karta hai.
// let value = "100.50";
// let result = parseFloat(value);
// console.log(result); // 100.5


// 5. Any Value to Boolean
// Boolean() kisi bhi value ko true ya false mein convert karta hai.
// console.log(Boolean(1));       // true
// console.log(Boolean(0));       // false
// console.log(Boolean("hello")); // true
// console.log(Boolean(""));      // false
// console.log(Boolean(null));    // false


// 6. Array to String
// String() array ko string mein convert kar sakta hai.
// let fruits = ["apple", "mango", "banana"];
// let result = String(fruits);
// console.log(result);
// // apple,mango,banana
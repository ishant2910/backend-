//3 types of it: in-bult, application, thirdparty middleware
// currently studing application middleware

const express = require('express');
const app = express();
const logger = require('./E5-logger-function(middleware)')
const authorize = require('./E5-authorize-function(middleware')

//app.use("/api", logger) 
//  logger will apply to '/api' and routes after '/api' example:
//  '/api/about'

// To put multiple middleware function together use array or dont use array
app.use("/api", [ logger,authorize ]) // OR  app.use("/api", logger,authorize )

app.get('/', (req, res) => {
    res.send('home');
})
app.get('/api/about', (req, res) => {
    res.send('about');
})
app.get('/api/about/me', (req, res) => {
    res.send('about me..');
})
app.get('/api/items', (req, res) => {
    console.log(req.user);
    res.send('items');
}) //http://localhost:5000/api/items?user=john = print items, else not rint items 

// If we write:
// app.use(logger);
// then logger will apply in all routes automatically 
// and not need give referance b/w url & callback argument like:
//      app.get('/', logger, (req, res) => {
//          res.send('home');
//      })


app.listen(5000, () => {
    console.log("Server listening on port 5000 http://localhost:5000 ..............");
})
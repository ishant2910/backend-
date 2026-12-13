const express = require('express');
const path = require('path');

const app = express();

//setup static and middleware
app.use(express.static('./public'));// Always put html file in 1st position in public name folder
                                    // cause static() will first load 1rst file and then 2nd, 3rd, and other file
                                    // these files will load if that are connected to previuos file

// app.get('/', (req, res) => {
//     res.sendFile(path.resolve(__dirname, './nav-app/nav-bar.html')); // .join() can use also that will give same output as .resolve() gives
//  }) // We can remove line 11-13, output will not affect for '/' page

app.use((req, res) => {
    res.status(404).send('<h1>resource not found</h1>');
})

app.listen(5000, () => {
    console.log("Server listening on port 5000 http://localhost:5000");
})
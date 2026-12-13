const express = require('express');
const app = express();
const mongoose = require('mongoose');

const signup = require('./signup');


const path = require('path');

// app.use(express.static('./japp'));

app.use(express.json());

async function connectDB() {
    try {
        const response = await mongoose.connect("mongodb+srv://pishant564_db_user:QPfk0lrrbNAfotQp@cluster0.mwhc3zh.mongodb.net/login");
        console.log("connected to mongodb...");
    } catch (err) {
        console.log("connection error: ", err);
    }
}
connectDB();

// app.get ('login/forgot', (req, res) => {
//     res.sendFile(path.join(__dirname, 'login.html'));
// })

// app.post('/login/forgot', async (req, res) => {
//     try {
//         console.log("Button clicked on frontend!");

//         res.json({
//             message: "Backend received your click on forgot password!"
//         });
//     }
//     catch (err) {
//         res.status(500).json({
//             Message: "Post method not applying on login-forgot",
//             Error: err.message
//         });
//     }
// })




app.get('/home', (req, res) => {
    res.status(200).send('<h1>Welcome</h1>');
})

app.get('/signup', (req, res) => {
    res.sendFile(path.join(__dirname, 'signup.html'));
});

app.post('/signup', async (req, res) => {
    try {

        const newUser = new signup({
            Username: req.body.Username,
            Password: req.body.Password,
        });

        const saved = await newUser.save();

        res.status(200).json({
            Message: "Post method applied",
            User: saved
        });

        } catch (err) {
        res.status(500).json({
            Message: "Post method not applying",
            Error: err.message
        });

    }
});

app.get('/signup', async (req, res) => {
    try {
        let signups = await signup.find();
        res.status(200).json(signups)
    }
    catch (err) {
        res.status(500).json({
            Message: "Post method not applying",
            Error: err.message
        });
    }
});



app.listen(5000, (req, res) => {
    console.log("listening on prt 3000");
})
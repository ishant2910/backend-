const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const loginSchema = require('./loginSchema');
const nodemailer = require('nodemailer');
const crypto = require('crypto');

require('dotenv').config();
console.log(process.env.EMAIL);
console.log(process.env.EMAIL_PASSWORD);

const app = express();

// middleware
app.use(express.json());

//email traansporter
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth:{
        user:process.env.EMAIL,
        pass:process.env.EMAIL_PASSWORD
    }
})

//connect to database
async function connectDB() {
    try {
        const response = await mongoose.connect("mongodb+srv://pishant564_db_user:QPfk0lrrbNAfotQp@cluster0.mwhc3zh.mongodb.net/otp");
        console.log("connected to mongodb...");
    } catch (err) {
        console.log("connection error: ", err);
    }
}
connectDB();

//for load file on '/login/forgot' 
app.get ('/login/forgot', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
}) 

const userOTP = {};

//post data of '/login/forgot' to database 
app.post('/login/forgot', async (req, res) => {
    try {

        const {email} = req.body;
        const otp = crypto.randomInt(100000,1000000);
        userOTP[email] = otp;
        await transporter.sendMail({
            from:process.env.EMAIL,
            to: email,
            subject:"YOUR LOGIN OTP",
            text:`your otp is ${otp}`
        })

        let data = await loginSchema.create({
            action:"forgot password clicked1234",
            email: email
        })
        res.status(200).json({
            message: "Backend received your click on forgot password!      OTP send successfully",
            savedMessage: data
        });
        console.log("Button clicked on frontend!");
         
    }
    catch (err) {
        res.status(500).json({
            Message: "Post method not applying on login-forgot",
            Error: err.message
        });
    }
})

app.post('/login/forgot/verify', async (req, res) => {
    const {otp,email} = req.body;
    if (userOTP[email] == otp){
        delete userOTP[email];
        res.json({ message:"login successful"});
    }
    else{
        res.json({ message:"invalid otp"});
    }
})

//get api 
app.get('/login/forgot', async (req, res) => {
    try {
        let loginSchemas = await loginSchema.find();
        res.status(200).json(loginSchemas)
    }
    catch (err) {
        res.status(500).json({
            Message: "Post method not applying",
            Error: err.message
        });
    }
})

//listen
app.listen(5000, (req, res) => {
    console.log("listening on prt 5000");
})
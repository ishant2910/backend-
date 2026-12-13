
const express = require('express');
const mongoose = require('mongoose');

const app = express();
//QPfk0lrrbNAfotQp is password of mongodb atla user id
mongoose.connect("mongodb+srv://pishant564_db_user:QPfk0lrrbNAfotQp@cluster0.mwhc3zh.mongodb.net/tutorial/")
.then(() => {
    console.log("MongoDB Connected Successfully!");
})
.catch((error) => {
    console.log("MongoDB Connection Error:", error);
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});



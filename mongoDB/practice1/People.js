const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    Name : {
        type: String,
        required: true
    },
    Surname : {
        type: String,
        required: true 
    },
    Age : {
        type: Number,
        required : false
    },
    isStudent:{
        type:Boolean,
        default: true
    }
});
const People = mongoose.model("user", userSchema);
module.exports = People;
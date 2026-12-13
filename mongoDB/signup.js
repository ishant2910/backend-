const mongoose = require('mongoose');
const schema = new mongoose.Schema({
    Username : {
        type: String,
        required: true,
        unique: true
    },
    Password : {
        type: String,
        required: true 
    },
});
const signup = mongoose.model("signup", schema);
module.exports = signup;
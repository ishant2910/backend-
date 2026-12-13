const mongoose = require('mongoose');
const schema = new mongoose.Schema({
    email : {
        type: String,
    },
    action : {
        type: String,
    },
    clickedAt : {
        type: Date,
        default: Date.now
    }
});
const loginSchema = mongoose.model("loginSchema", schema);
module.exports = loginSchema;
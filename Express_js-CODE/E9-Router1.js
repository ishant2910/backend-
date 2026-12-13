const express = require('express')
const router = express.Router();
router.get("/", (req, res) => {
    res.send("student home page")
})
router.get("/profile", (req, res) => {
    res.send("student profile")
})
module.exports = router
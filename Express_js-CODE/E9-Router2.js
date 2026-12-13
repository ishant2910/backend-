const express = require('express')
const router = express.Router();
router.get("/", (req, res) => {
    res.send("teacher home page")
})
router.get("/profile", (req, res) => {
    res.send("teacher profile")
})
module.exports = router;
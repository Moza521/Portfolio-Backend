const mongoose = require("mongoose");

const headerSchema = new mongoose.Schema({
    title: {
        type: String,
    },
    navLinks: {
        type: Array
    },
    button: {
        type: String
    },
})

module.exports = mongoose.model("Header", headerSchema)
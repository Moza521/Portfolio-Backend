const mongoose = require("mongoose");

const homeSchema = new mongoose.Schema({
    title: {
        type: String,
    },
    description: {
        type: String,
    },
    personalImage: {
        type: String,
    },
    image: {
        type: String,
    },
})

module.exports = mongoose.model("Home", homeSchema);
const mongoose = require("mongoose");

const footerSchema = new mongoose.Schema({
    title: {
        type: String
    },
    description: {
        type: String
    },
    socialLinks: {
        type: Array
    },
})

module.exports = mongoose.model("Footer", footerSchema)

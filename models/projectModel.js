const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
    projectTitle: {
        type: String
    },
    projectDescription: {
        type: String
    },
    projectButtons: {
        type: Array
    },
    skillsTitle: {
        type: String
    }
})

module.exports = mongoose.model("Project", projectSchema)
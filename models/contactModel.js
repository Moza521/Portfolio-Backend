const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
  title: {
    type: String,
  },
  description: {
    type: String,
  },
  button: {
    type: String,
  },
});

module.exports = mongoose.model("Contact", contactSchema);

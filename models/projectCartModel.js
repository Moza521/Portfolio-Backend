const mongoose = require("mongoose");

const projectCartSchema = new mongoose.Schema({
  title: {
    type: String,
  },
  description: {
    type: String,
  },
  image: {
    type: String,
  },
  gitLink: {
    type: String,
  },
  link: {
    type: String,
  },
  detailsLink: {
    type: String,
  },
});

module.exports = mongoose.model("ProjectCart", projectCartSchema);

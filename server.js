const express = require("express");
const app = express();
const port = 3000;
const mongoose = require("mongoose");
const cors = require("cors");

mongoose.connect("mongodb://localhost:27017/portfolio").then(() => {
    console.log("Connected to MongoDB");
}).catch((error) => {
    console.log(error);
})

app.use(express.json());

app.use(cors())
app.use('/uploads', express.static('uploads'))
const headerRoutes = require("./routes/headerRoutes")
const aboutRoutes = require("./routes/aboutRoutes")
const homeRoutes = require("./routes/HomeRoutes")
const skillsRoutes = require("./routes/skillsRoutes")
const contactRoutes = require("./routes/contactRoutes")
const footerRoutes = require("./routes/footerRoutes")
const projectRoutes = require("./routes/projectRoutes")
const projectCartRoutes = require("./routes/projectCartRoutes")

app.use("/header", headerRoutes)
app.use("/about", aboutRoutes)
app.use("/home", homeRoutes)
app.use("/skills", skillsRoutes)
app.use("/contact", contactRoutes)
app.use("/footer", footerRoutes)
app.use("/project", projectRoutes)
app.use("/projectCart", projectCartRoutes)


app.listen(port, () => {
    console.log(`app listening on port ${port}`);
});

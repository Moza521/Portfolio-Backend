const express = require("express");
const router = express.Router();
const multer = require("multer");
const About = require("../models/aboutModel")
const globalServices = require("./globalServices")

router.get('/', globalServices.getAll(About))

router.get('/:id', globalServices.getOne(About))

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads")
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "_" + file.originalname)
    }
})

const upload = multer({ storage })

router.post('/', upload.single("image"), async (req, res) => {
    const { title, description } = req.body
    const about = await About.create({ title, description, image: req.file.filename })
    res.status(200).json(about)
})

router.put('/:id', upload.single("image"), async (req, res) => {
    const { title, description } = req.body;
    let updateData = { title, description };
    if (req.file) {
        updateData.image = req.file.filename;
    }
    const about = await About.updateOne({ _id: req.params.id }, updateData, { new: true })
    res.status(200).json(about)
})

router.delete('/:id', globalServices.deleteOne(About))

module.exports = router;
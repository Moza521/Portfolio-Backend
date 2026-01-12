const express = require("express");
const router = express.Router();
const Skills = require("../models/skillsModel")
const multer = require("multer");
const globalServices = require("./globalServices")

router.get('/', globalServices.getAll(Skills))

router.get('/:id', globalServices.getOne(Skills))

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
    const image = req.file.filename
    if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" })
    }
    const skills = await Skills.create({ title, description, image })
    res.status(200).json(skills)
})

router.put('/:id', upload.single("skillImage"), async (req, res) => {
    const { skillTitle, skillDescription } = req.body
    let updateData = { skillTitle, skillDescription };
    if (req.file) {
        updateData.skillImage = req.file.filename;
    }
    const skills = await Skills.updateOne({ _id: req.params.id }, updateData, { new: true })
    res.status(200).json(skills)
})

router.delete('/:id', globalServices.deleteOne(Skills))

module.exports = router;
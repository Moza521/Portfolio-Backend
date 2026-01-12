const express = require("express");
const router = express.Router();
const ProjectCart = require("../models/projectCartModel")
const multer = require("multer")
const globalServices = require("./globalServices")

router.get('/', globalServices.getAll(ProjectCart))

router.get('/:id', globalServices.getOne(ProjectCart))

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
    const { title, description, link, gitlink, detailsLink } = req.body
    const projectCart = await ProjectCart.create({ title, description, image: req.file.filename, link, gitlink, detailsLink })
    res.status(201).json(projectCart)
})

router.put('/:id', upload.single("image"), async (req, res) => {
    const { title, description, link, gitlink, detailsLink } = req.body
    let updateData = { title, description, link, gitlink, detailsLink };
    if (req.file) {
        updateData.image = req.file.filename;
    }
    const projectCart = await ProjectCart.updateOne({ _id: req.params.id }, updateData, { new: true })
    res.status(200).json(projectCart)
})

router.delete('/:id', globalServices.deleteOne(ProjectCart))

module.exports = router;
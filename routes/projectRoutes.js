const express = require("express");
const router = express.Router();
const Project = require("../models/projectModel")
const globalServices = require("./globalServices")

router.get('/', globalServices.getAll(Project))

router.post('/', globalServices.createOne(Project))

router.put('/:id', globalServices.updateOne(Project))

router.delete('/:id', globalServices.deleteOne(Project))

router.get('/:id', globalServices.getOne(Project))

module.exports = router;
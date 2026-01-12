const express = require("express");
const router = express.Router();
const Contact = require("../models/contactModel")
const globalServices = require("./globalServices")

router.get('/', globalServices.getAll(Contact))

router.post('/', globalServices.createOne(Contact))

router.put('/:id', globalServices.updateOne(Contact))

router.delete('/:id', globalServices.deleteOne(Contact))

router.get('/:id', globalServices.getOne(Contact))



module.exports = router;
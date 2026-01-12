const express = require("express");
const router = express.Router();
const Footer = require("../models/footerModel")
const globalServices = require("./globalServices")

router.get('/', globalServices.getAll(Footer))

router.post('/', globalServices.createOne(Footer))

router.put('/:id', globalServices.updateOne(Footer))

router.delete('/:id', globalServices.deleteOne(Footer))

router.get('/:id', globalServices.getOne(Footer))

module.exports = router;

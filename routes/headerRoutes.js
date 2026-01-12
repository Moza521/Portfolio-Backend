const express = require("express");
const router = express.Router();
const Header = require("../models/headerModel")
const globalServices = require("./globalServices")

router.get('/', globalServices.getAll(Header))

router.post('/', globalServices.createOne(Header))

router.put('/:id', globalServices.updateOne(Header))

router.delete('/:id', globalServices.deleteOne(Header))

router.get('/:id', globalServices.getOne(Header))



module.exports = router;
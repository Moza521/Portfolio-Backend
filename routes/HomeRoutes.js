const express = require("express");
const router = express.Router();
const multer = require("multer");
const Home = require("../models/homeModel");
const globalServices = require("./globalServices");

router.get("/", globalServices.getAll(Home));

router.get("/:id", globalServices.getOne(Home));

router.delete("/:id", globalServices.deleteOne(Home));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "_" + file.originalname);
  },
});

const upload = multer({ storage });

router.post(
  "/",
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "personalImage", maxCount: 1 },
  ]),
  async (req, res) => {
    const { title, description } = req.body;
    let data = { title, description };
    const image = req.files["image"] ? req.files["image"][0].filename : null;
    const personalImage = req.files["personalImage"]
      ? req.files["personalImage"][0].filename
      : null;
    data.image = image;
    data.personalImage = personalImage;
    const home = await Home.create(data);
    res.status(200).json(home);
  }
);

router.put(
  "/:id",
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "personalImage", maxCount: 1 },
  ]),
  async (req, res) => {
    const { title, description } = req.body;

    let updateData = { title, description };

    const image = req.files["image"] ? req.files["image"][0].filename : null;
    const personalImage = req.files["personalImage"]
      ? req.files["personalImage"][0].filename
      : null;
    if (image) {
      updateData.image = image;
    }
    if (personalImage) {
      updateData.personalImage = personalImage;
    }
    const home = await Home.updateOne({ _id: req.params.id }, updateData, {
      new: true,
    });
    res.status(200).json(home);
  }
);

module.exports = router;

const express = require("express");
const multer = require("multer");
const path = require("path");
const cors = require("./cors");
const cloudinary = require("../config/cloudinary");
const Tools = require("../models/tools");
const authenticate = require("../authenticate");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "public/images/Tools");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });
const ToolsRouter = express.Router();

ToolsRouter.route("/")
  .options(cors.corsWithOptions, (req, res) => res.sendStatus(200))
  .get(cors.cors, (req, res, next) => {
    Tools.find(req.query)
      .then((tools) => res.status(200).json(tools))
      .catch(next);
  })
  .post(
    cors.corsWithOptions,
    authenticate.verifyUser,
    authenticate.verifyAdmin,
    upload.single("image"),
    async (req, res) => {
      const { name, description, prices } = req.body;
      let imagePath = req.file ? req.file.path : req.body.image;
      if (imagePath && !/^https?:\/\//i.test(imagePath)) {
        imagePath = imagePath.replace(/^public[\/\\]/, "");
      }

      const parsedPrices = Array.isArray(prices)
        ? prices.map(Number)
        : typeof prices === "string"
        ? prices.split(",").map((p) => Number(p.trim()))
        : [];

      try {
        const newTool = await Tools.create({
          image: imagePath,
          name,
          description,
          prices: parsedPrices,
        });
        return res.status(201).json(newTool);
      } catch (error) {
        return res.status(500).json({ message: error.message });
      }
    }
  );

ToolsRouter.route("/:deleteId")
  .options(cors.corsWithOptions, (req, res) => res.sendStatus(200))
  .delete(cors.corsWithOptions, authenticate.verifyUser, authenticate.verifyAdmin, async (req, res, next) => {
    try {
      const tool = await Tools.findById(req.params.deleteId);
      if (!tool) {
        return res.status(404).json({ message: `Tool ${req.params.deleteId} not found` });
      }

      if (tool.image && tool.image.includes("cloudinary.com")) {
        const parts = tool.image.split("/");
        const publicId = parts[parts.length - 1].split(".")[0];
        await cloudinary.uploader.destroy(`galaxyReno/tools/${publicId}`);
      }

      await Tools.findByIdAndDelete(req.params.deleteId);
      return res.status(200).json(tool);
    } catch (err) {
      return next(err);
    }
  });

module.exports = ToolsRouter;

const express = require("express");
const cors = require("./cors");
const cloudinary = require("../config/cloudinary");
const Services = require("../models/service");
const authenticate = require("../authenticate");

const ServiceRouter = express.Router();

ServiceRouter.route("/")
  .options(cors.corsWithOptions, (req, res) => res.sendStatus(200))
  .get(cors.cors, (req, res, next) => {
    Services.find(req.query)
      .then((services) => res.status(200).json(services))
      .catch(next);
  })
  .post(cors.corsWithOptions, authenticate.verifyUser, authenticate.verifyAdmin, async (req, res) => {
    try {
      const { name, description, mainImg } = req.body;
      if (!mainImg) {
        return res.status(400).json({ error: "Main image URL is required." });
      }
      const newService = await Services.create({ name, description, mainImg });
      return res.status(201).json(newService);
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  });

ServiceRouter.route("/:deleteId")
  .options(cors.corsWithOptions, (req, res) => res.sendStatus(200))
  .delete(cors.corsWithOptions, authenticate.verifyUser, authenticate.verifyAdmin, async (req, res, next) => {
    try {
      const service = await Services.findById(req.params.deleteId);
      if (!service) {
        return res.status(404).json({ error: `Service ${req.params.deleteId} not found` });
      }

      if (service.mainImg && service.mainImg.includes("cloudinary.com")) {
        const parts = service.mainImg.split("/");
        const publicId = parts[parts.length - 1].split(".")[0];
        await cloudinary.uploader.destroy(`galaxyReno/services/${publicId}`);
      }

      await Services.findByIdAndDelete(req.params.deleteId);
      return res.status(200).json({ message: "Service and associated images deleted successfully." });
    } catch (error) {
      return next(error);
    }
  });

module.exports = ServiceRouter;

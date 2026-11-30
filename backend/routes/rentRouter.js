const express = require("express");
const cors = require("./cors");
const Rents = require("../models/rent");
const authenticate = require("../authenticate");

const RentRouter = express.Router();

RentRouter.route("/")
  .options(cors.corsWithOptions, (req, res) => {
    res.sendStatus(200);
  })
  .get(cors.corsWithOptions, authenticate.verifyUser, authenticate.verifyAdmin, (req, res, next) => {
    Rents.find(req.query)
      .sort({ createdAt: -1 })
      .then((rents) => res.status(200).json(rents))
      .catch(next);
  })
  .post(cors.corsWithOptions, async (req, res) => {
    const rentData = req.body;

    let location;
    if (typeof rentData.location === "string") {
      location = rentData.location;
    } else if (
      rentData.location &&
      typeof rentData.location.latitude === "number" &&
      typeof rentData.location.longitude === "number"
    ) {
      location = {
        latitude: rentData.location.latitude,
        longitude: rentData.location.longitude,
      };
    } else {
      return res.status(400).json({ message: "Invalid location format" });
    }

    try {
      const newRent = await Rents.create({
        name: rentData.name,
        email: rentData.email,
        phone: rentData.phone,
        toolId: rentData.toolId,
        duration: rentData.duration,
        pickupMethod: rentData.pickupMethod,
        price: Number(rentData.price),
        charge: Number(rentData.charge) || 0,
        location,
      });
      return res.status(201).json(newRent);
    } catch (error) {
      console.error("Error creating rent:", error);
      return res.status(500).json({ message: error.message });
    }
  });

RentRouter.route("/:rentid/trackstat")
  .options(cors.corsWithOptions, (req, res) => {
    res.sendStatus(200);
  })
  .get(cors.cors, async (req, res) => {
    try {
      const rent = await Rents.findById(
        req.params.rentid,
        "trackingStatus tracking pickupMethod duration location"
      );

      if (!rent) {
        return res.status(404).json({ message: "Rent record not found" });
      }

      return res.status(200).json({
        trackingStatus: rent.trackingStatus,
        tracking: rent.tracking || { isTracking: false, currentLocation: null },
        pickupMethod: rent.pickupMethod,
        duration: rent.duration,
        destination: rent.location,
      });
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  })
  .post(
    cors.corsWithOptions,
    authenticate.verifyUser,
    authenticate.verifyAdmin,
    async (req, res) => {
      const { trackingStatus } = req.body;

      if (!["pending", "in_progress", "completed"].includes(trackingStatus)) {
        return res.status(400).json({ message: "Invalid tracking status" });
      }

      try {
        const updateDoc = {
          trackingStatus,
          "tracking.isTracking": trackingStatus === "in_progress",
        };

        const updatedRent = await Rents.findByIdAndUpdate(
          req.params.rentid,
          { $set: updateDoc },
          { new: true }
        );

        if (!updatedRent) {
          return res.status(404).json({ message: "Rent record not found" });
        }

        const io = req.app.get("io");
        if (io) {
          io.to(String(req.params.rentid)).emit("statusUpdated", {
            trackingStatus: updatedRent.trackingStatus,
            isTracking: updatedRent.tracking?.isTracking || false,
          });
        }

        return res.status(200).json(updatedRent);
      } catch (err) {
        return res.status(500).json({ message: err.message });
      }
    }
  );

RentRouter.route("/:rentid/location")
  .options(cors.corsWithOptions, (req, res) => {
    res.sendStatus(200);
  })
  .post(
    cors.corsWithOptions,
    authenticate.verifyUser,
    authenticate.verifyAdmin,
    async (req, res) => {
      const lat = Number(req.body.latitude);
      const lng = Number(req.body.longitude);

      if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
        return res.status(400).json({ message: "Valid numeric latitude and longitude are required." });
      }

      try {
        const existing = await Rents.findById(req.params.rentid);
        if (!existing) {
          return res.status(404).json({ message: "Rent record not found" });
        }

        const updatedAt = new Date();
        const nextStatus = existing.trackingStatus === "pending" ? "in_progress" : existing.trackingStatus;

        const updatedRent = await Rents.findByIdAndUpdate(
          req.params.rentid,
          {
            $set: {
              trackingStatus: nextStatus,
              "tracking.isTracking": nextStatus === "in_progress",
              "tracking.currentLocation": {
                latitude: lat,
                longitude: lng,
                updatedAt,
              },
            },
          },
          { new: true }
        );

        const io = req.app.get("io");
        if (io) {
          io.to(String(req.params.rentid)).emit("locationUpdated", {
            latitude: lat,
            longitude: lng,
            updatedAt: updatedAt.toISOString(),
            trackingStatus: updatedRent.trackingStatus,
          });
        }

        return res.status(200).json({
          trackingStatus: updatedRent.trackingStatus,
          tracking: updatedRent.tracking,
        });
      } catch (err) {
        return res.status(500).json({ message: err.message });
      }
    }
  );

RentRouter.route("/:deleteId")
  .options(cors.corsWithOptions, (req, res) => {
    res.sendStatus(200);
  })
  .delete(
    cors.corsWithOptions,
    authenticate.verifyUser,
    authenticate.verifyAdmin,
    (req, res, next) => {
      Rents.findByIdAndDelete(req.params.deleteId)
        .then((response) => {
          if (response) {
            return res.status(200).json(response);
          }
          return res.status(404).json({ message: `Rent ${req.params.deleteId} not found` });
        })
        .catch(next);
    }
  );

module.exports = RentRouter;

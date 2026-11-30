const express = require("express");
const cors = require("./cors");
const { draftAppointmentInquiry } = require("../services/geminiService");

const AiRouter = express.Router();

AiRouter.route("/draft-appointment")
  .options(cors.corsWithOptions, (req, res) => {
    res.sendStatus(200);
  })
  .post(cors.corsWithOptions, async (req, res) => {
    try {
      const { serviceName, responses, location } = req.body || {};

      if (!serviceName || typeof serviceName !== "string" || !serviceName.trim()) {
        return res.status(400).json({
          success: false,
          message: "serviceName is required.",
        });
      }

      const result = await draftAppointmentInquiry({
        serviceName,
        responses,
        location,
      });

      return res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      const status = error.status || 500;
      return res.status(status).json({
        success: false,
        message: error.message || "Failed to draft appointment inquiry.",
      });
    }
  });

module.exports = AiRouter;

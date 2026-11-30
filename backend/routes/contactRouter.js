const express = require("express");
const cors = require("./cors");
const Contact = require("../models/contact");
const authenticate = require("../authenticate");

const ContactRouter = express.Router();

ContactRouter.route("/")
  .options(cors.corsWithOptions, (req, res) => {
    res.sendStatus(200);
  })
  .get(cors.corsWithOptions, authenticate.verifyUser, authenticate.verifyAdmin, (req, res, next) => {
    Contact.find(req.query)
      .sort({ createdAt: -1 })
      .then((contacts) => res.status(200).json(contacts))
      .catch(next);
  })
  .post(cors.corsWithOptions, async (req, res) => {
    const { name, phone, email, address, description, mainImgUrl } = req.body;

    try {
      const createdContact = await Contact.create({
        image: mainImgUrl || null,
        name,
        phone,
        email,
        address,
        description,
      });
      return res.status(200).json(createdContact);
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  });

module.exports = ContactRouter;

const express = require("express");
const bodyParser = require("body-parser");
const passport = require("passport");
const User = require("../models/user");
const authenticate = require("../authenticate");
const cors = require("./cors");

const router = express.Router();
router.use(bodyParser.json());

router.options("*", cors.corsWithOptions, (req, res) => {
  res.sendStatus(200);
});

router
  .route("/")
  .get(cors.corsWithOptions, authenticate.verifyUser, authenticate.verifyAdmin, async (req, res, next) => {
    try {
      const users = await User.find({});
      return res.status(200).json(users);
    } catch (err) {
      return next(err);
    }
  });

router.post("/signup", cors.corsWithOptions, async (req, res) => {
  try {
    const newUser = new User({
      username: req.body.username,
      firstname: req.body.firstname || "",
      lastname: req.body.lastname || "",
    });
    const registeredUser = await User.register(newUser, req.body.password);
    return res.status(200).json({
      success: true,
      status: "Registration Successful!",
      userId: registeredUser._id,
    });
  } catch (err) {
    return res.status(500).json({ success: false, err: err.message || err });
  }
});

router.post("/login", cors.corsWithOptions, (req, res, next) => {
  passport.authenticate("local", { session: false }, async (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      return res.status(401).json({
        success: false,
        status: "Login Unsuccessful!",
        err: info,
      });
    }

    try {
      const token = authenticate.getToken({ _id: user._id });
      const dbUser = await User.findById(user._id);
      return res.status(200).json({
        success: true,
        admin: Boolean(dbUser && dbUser.admin),
        status: "Login Successful!",
        token,
      });
    } catch (lookupErr) {
      return next(lookupErr);
    }
  })(req, res, next);
});

router.get("/checkJWTtoken", cors.corsWithOptions, authenticate.verifyUser, (req, res) => {
  return res.status(200).json({
    status: "JWT valid!",
    success: true,
    user: {
      _id: req.user._id,
      username: req.user.username,
      admin: Boolean(req.user.admin),
    },
  });
});

router.delete(
  "/:userId",
  cors.corsWithOptions,
  authenticate.verifyUser,
  authenticate.verifyAdmin,
  async (req, res) => {
    try {
      const result = await User.findByIdAndDelete(req.params.userId);
      if (result) {
        return res.status(204).send();
      }
      return res.status(404).json({ error: "User not found" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Internal Server Error" });
    }
  }
);

module.exports = router;

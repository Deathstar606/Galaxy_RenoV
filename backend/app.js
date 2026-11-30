const express = require("express");
const http = require("http");
const path = require("path");
const logger = require("morgan");
const passport = require("passport");
const bodyParser = require("body-parser");
const { Server } = require("socket.io");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const connectToDatabase = require("./utils/db");
const Rents = require("./models/rent");
const { whitelist } = require("./routes/cors");

const indexRouter = require("./routes/index");
const usersRouter = require("./routes/users");
const servicesRouter = require("./routes/serviceRouter");
const toolsRouter = require("./routes/toolsRouter");
const rentsRouter = require("./routes/rentRouter");
const contactRouter = require("./routes/contactRouter");
const mailRouter = require("./routes/mailRouter");
const aiRouter = require("./routes/aiRouter");

mongoose.set("strictQuery", false);
mongoose.set("bufferCommands", false);

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || whitelist.includes(origin)) {
      callback(null, true);
    } else {
      const error = new Error(`Not allowed by CORS: ${origin}`);
      error.status = 403;
      callback(error);
    }
  },
  credentials: true,
  optionsSuccessStatus: 200,
};

const app = express();
app.use(cors(corsOptions));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "jade");

app.use(logger("dev"));
app.use(bodyParser.json({ limit: "2mb" }));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(passport.initialize());

// Ensure DB connection before handling DB-backed routes (skip for /ai which is stateless)
app.use(async (req, res, next) => {
  if (req.path.startsWith("/ai")) {
    return next();
  }
  try {
    await connectToDatabase();
    return next();
  } catch (err) {
    console.error("Error connecting to DB:", err);
    return res.status(500).json({ error: "Database connection error" });
  }
});

app.use("/", indexRouter);
app.use("/users", usersRouter);
app.use(express.static(path.join(__dirname, "public")));
app.use("/services", servicesRouter);
app.use("/tools", toolsRouter);
app.use("/rents", rentsRouter);
app.use("/contact", contactRouter);
app.use("/mail", mailRouter);
app.use("/ai", aiRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack || err.message);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
});

const server = http.createServer(app);
server.setTimeout(15000);

const io = new Server(server, {
  cors: {
    origin: whitelist,
    methods: ["GET", "POST"],
    credentials: true,
  },
});

app.set("io", io);

io.on("connection", (socket) => {
  socket.on("joinTrackingRoom", (rentId) => {
    if (rentId) {
      socket.join(String(rentId));
    }
  });

  socket.on("leaveTrackingRoom", (rentId) => {
    if (rentId) {
      socket.leave(String(rentId));
    }
  });

  socket.on("updateLocation", async (data) => {
    try {
      const { rentId, latitude, longitude } = data || {};
      const lat = Number(latitude);
      const lng = Number(longitude);
      if (!rentId || !Number.isFinite(lat) || !Number.isFinite(lng)) return;

      await connectToDatabase();
      const rent = await Rents.findById(rentId);
      if (!rent || rent.trackingStatus !== "in_progress") return;

      const updatedAt = new Date();
      await Rents.findByIdAndUpdate(rentId, {
        $set: {
          "tracking.isTracking": true,
          "tracking.currentLocation": {
            latitude: lat,
            longitude: lng,
            updatedAt,
          },
        },
      });

      io.to(String(rentId)).emit("locationUpdated", {
        latitude: lat,
        longitude: lng,
        updatedAt: updatedAt.toISOString(),
        trackingStatus: rent.trackingStatus,
      });
    } catch (err) {
      console.error("Socket updateLocation error:", err.message);
    }
  });
});

if (require.main === module) {
  const port = process.env.PORT || 9000;
  server.listen(port, () => {
    console.log("Server listening on port", port);
  });
}

app.server = server;
module.exports = app;

const cors = require("cors");

const whitelist = [
  "https://localhost:3443",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "https://galaxyhomesolutions.ca",
  "https://www.galaxyhomesolutions.ca",
];

const corsOptionsDelegate = (req, callback) => {
  const origin = req.header("Origin");
  if (!origin || whitelist.includes(origin)) {
    callback(null, { origin: true, credentials: true });
  } else {
    callback(null, { origin: false });
  }
};

exports.whitelist = whitelist;
exports.cors = cors();
exports.corsWithOptions = cors(corsOptionsDelegate);

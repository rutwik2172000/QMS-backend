const env = require("./env");

const corsOptions = {
  origin: env.cors.origin,
  credentials: true,
};

module.exports = corsOptions;
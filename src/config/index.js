module.exports = {
  env: require("./env"),
  connectDB: require("./db"),
  corsOptions: require("./cors"),
  upload: require("./multer"),
};
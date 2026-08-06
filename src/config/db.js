const mongoose = require("mongoose");
const env = require("./env");

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(env.database.uri);

    console.log("MongoDB Connected");
    console.log(`Database : ${connection.connection.name}`);
    console.log(`Host     : ${connection.connection.host}`);
  } catch (error) {
    console.error("MongoDB Connection Failed");
    console.error(error.message);

    process.exit(1);
  }
};

module.exports = connectDB;
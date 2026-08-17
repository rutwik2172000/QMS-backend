import mongoose from "mongoose";
import env from "./env.js";
import { logger } from "../utils/index.js";

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(env.database.uri);

    logger.success("MongoDB Connected");
    logger.info(`Database : ${connection.connection.name}`);
    logger.info(`Host     : ${connection.connection.host}`);
  } catch (error) {
    logger.error("MongoDB Connection Failed");
    logger.error(error.message);

    process.exit(1);
  }
};

export default connectDB;
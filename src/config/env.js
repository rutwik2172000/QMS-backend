import dotenv from "dotenv";

dotenv.config();

const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 5000,

  app: {
    name: process.env.APP_NAME || "QMS Backend",
    version: process.env.APP_VERSION || "1.0.0",
  },

  database: {
    uri: process.env.MONGODB_URI,
  },

  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  },

  upload: {
    path: process.env.UPLOAD_PATH || "uploads",
  },

  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  },
};

if (!env.database.uri) {
  throw new Error("MONGODB_URI is required in .env");
}

if (!env.jwt.secret) {
  throw new Error("JWT_SECRET is required in .env");
}

export default env;
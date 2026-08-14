import env from "./env.js";

const corsOptions = {
  origin: env.cors.origin,
  credentials: true,
};

export default corsOptions;
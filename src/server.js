import app from "./app.js";
import { env, connectDB } from "./config/index.js";
import { logger } from "./utils/index.js";

try {
  await connectDB();

  app.listen(env.port, () => {
    logger.success(`${env.app.name} Started`);
    logger.info(`Environment : ${env.nodeEnv}`);
    logger.info(`Server      : http://localhost:${env.port}`);
  });
} catch (error) {
  logger.error("Failed to start server");
  logger.error(error);

  process.exit(1);
}
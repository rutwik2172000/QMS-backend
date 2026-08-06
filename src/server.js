const app = require("./app");

const {
  env,
  connectDB,
} = require("./config");

const startServer = async () => {
  try {
    await connectDB();

    app.listen(env.port, () => {
      console.log(`${env.app.name} Started`);
      console.log(`Environment : ${env.nodeEnv}`);
      console.log(`Server      : http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error("Failed to start server");
    console.error(error);
    process.exit(1);
  }
};

startServer();
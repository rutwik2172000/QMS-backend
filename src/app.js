const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");

const { env, corsOptions } = require("./config");

const {
  swaggerUi,
  swaggerSpec,
} = require("./docs/swagger");

const {
  authRoutes,
  userRoutes,
  categoryRoutes,
  queryRoutes,
  commentRoutes,
  dashboardRoutes,
} = require("./routes");

const {
  notFoundMiddleware,
  errorMiddleware,
} = require("./middlewares");

const app = express();

/* CORS */
app.use(cors(corsOptions));

/* Global Middlewares */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: `${env.app.name} is running successfully`,
    version: env.app.version,
  });
});

/* Swagger API Documentation */
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    explorer: true,
  })
);

/* API Routes */
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/queries", queryRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/dashboard", dashboardRoutes);

/* 404 Middleware */
app.use(notFoundMiddleware);

/* Global Error Middleware */
app.use(errorMiddleware);

module.exports = app;
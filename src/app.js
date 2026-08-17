import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";

import { env, corsOptions } from "./config/index.js";
import { swaggerUi, swaggerSpec } from "./docs/swagger.js";

import {
  authRoutes,
  userRoutes,
  categoryRoutes,
  queryRoutes,
  commentRoutes,
  dashboardRoutes,
} from "./routes/index.js";

import {
  notFoundMiddleware,
  errorMiddleware,
} from "./middlewares/index.js";

const app = express();

app.disable("x-powered-by");

/* CORS */
app.use(cors(corsOptions));

/* Global Middlewares */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));

/* Health Check */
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
// app.use("/api/comments", commentRoutes);
app.use("/api", commentRoutes);
app.use("/api/dashboard", dashboardRoutes);

/* 404 Middleware */
app.use(notFoundMiddleware);

/* Global Error Middleware */
app.use(errorMiddleware);

export default app;
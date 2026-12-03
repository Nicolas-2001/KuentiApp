import express from "express";
import cors from "cors";
import { ENVIRONMENT } from "./configs/environment.js";
import { sendResponse } from "./utils/send-response.js";
import { notFoundHandler } from "./middlewares/not-found.middleware.js";
import { errorHandler } from "./middlewares/error-handler.middleware.js";
import cookieParser from "cookie-parser";
import authRouter from "./modules/auth/auth.routes.js";

const app = express();
app.disable("x-powered-by");

app.use(cors({ origin: ENVIRONMENT.CORS_ORIGIN, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/api/health", (req, res) => {
	sendResponse.success(res, 200, null, "El servidor está funcionando");
});

app.use("/api", authRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;

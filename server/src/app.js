import express from "express";
import cors from "cors";
import { ENVIRONMENT } from "./configs/environment.js";
import { sendResponse } from "./utils/send-response.js";
import { notFoundHandler } from "./middlewares/not-found.middleware.js";
import { errorHandler } from "./middlewares/error-handler.middleware.js";

const app = express();
app.disable("x-powered-by");

app.use(cors({ origin: ENVIRONMENT.CORS_ORIGIN }));
app.use(express.json());

app.get("/api/health", (req, res) => {
	sendResponse.success(res, 200, null, "Server is running");
});

app.use(notFoundHandler);
app.use(errorHandler);

export default app;

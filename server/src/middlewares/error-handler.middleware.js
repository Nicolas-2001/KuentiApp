import { AppError } from "../errors/app-error.js";
import { sendResponse } from "../utils/send-response.js";

export function errorHandler(err, req, res, next) {
	if (err instanceof AppError) {
		return sendResponse.error(res, err.statusCode, err.message, err.errors);
	}
	if (err.type === "entity.parse.failed") {
		return sendResponse.error(res, 400, "Invalid JSON body");
	}
	console.error(err);
	return sendResponse.error(res, 500, "Internal server error");
}

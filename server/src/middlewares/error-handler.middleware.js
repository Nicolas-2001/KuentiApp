import { AppError } from "../errors/app-error.js";
import { translateMysqlError } from "../utils/mysql-errors.js";
import { sendResponse } from "../utils/send-response.js";

export function errorHandler(err, req, res, next) {
	err = translateMysqlError(err);
	if (err instanceof AppError) {
		return sendResponse.error(res, err.statusCode, err.message, err.errors);
	}
	if (err.type === "entity.parse.failed") {
		return sendResponse.error(res, 400, "El cuerpo de la solicitud no es un JSON válido");
	}
	console.error(err);
	return sendResponse.error(res, 500, "Error interno del servidor");
}

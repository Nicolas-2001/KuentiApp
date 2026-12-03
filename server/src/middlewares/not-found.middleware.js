import { NotFoundError } from "../errors/http-errors.js";

export function notFoundHandler(req, res, next) {
	next(new NotFoundError("Ruta no encontrada"));
}

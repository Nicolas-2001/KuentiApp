import { AppError } from "./app-error.js";

export class NotFoundError extends AppError {
	constructor(message = "Recurso no encontrado", errors = null) {
		super(message, 404, errors);
	}
}

export class BadRequestError extends AppError {
	constructor(message = "Solicitud inválida", errors = null) {
		super(message, 400, errors);
	}
}

export class UnauthorizedError extends AppError {
	constructor(message = "No autorizado", errors = null) {
		super(message, 401, errors);
	}
}

export class ForbiddenError extends AppError {
	constructor(message = "Acceso denegado", errors = null) {
		super(message, 403, errors);
	}
}

export class InternalServerError extends AppError {
	constructor(message = "Error interno del servidor", errors = null) {
		super(message, 500, errors);
	}
}

export class ConflictError extends AppError {
	constructor(message = "Conflicto", errors = null) {
		super(message, 409, errors);
	}
}

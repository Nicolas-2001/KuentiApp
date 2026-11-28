import { AppError } from "./app-error.js";

export class NotFoundError extends AppError {
	constructor(message = "Resource not found", errors = null) {
		super(message, 404, errors);
	}
}

export class BadRequestError extends AppError {
	constructor(message = "Bad request", errors = null) {
		super(message, 400, errors);
	}
}

export class UnauthorizedError extends AppError {
	constructor(message = "Unauthorized", errors = null) {
		super(message, 401, errors);
	}
}

export class ForbiddenError extends AppError {
	constructor(message = "Forbidden", errors = null) {
		super(message, 403, errors);
	}
}

export class InternalServerError extends AppError {
	constructor(message = "Internal server error", errors = null) {
		super(message, 500, errors);
	}
}

export class ConflictError extends AppError {
	constructor(message = "Conflict", errors = null) {
		super(message, 409, errors);
	}
}

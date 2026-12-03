import { BadRequestError, ConflictError } from "../errors/http-errors.js";

const MYSQL_ERRORS = {
	ER_DUP_ENTRY: {
		HttpError: ConflictError,
		messages: {
			uq_users_email: "El correo ya está registrado",
			uq_budgets_user_period: "Ya existe un presupuesto para ese mes",
		},
	},
	ER_NO_REFERENCED_ROW_2: {
		HttpError: BadRequestError,
		messages: {
			fk_transactions_category: "La categoría no existe",
		},
	},
	ER_ROW_IS_REFERENCED_2: {
		HttpError: ConflictError,
		messages: {
			fk_transactions_category: "La categoría tiene movimientos y no se puede eliminar",
		},
	},
};

function getConstraintName(error) {
	const match = error.sqlMessage?.match(/for key '(?:[^.']+\.)?([^']+)'|CONSTRAINT `([^`]+)`/);
	return match?.[1] ?? match?.[2];
}

export function translateMysqlError(error) {
	const rule = MYSQL_ERRORS[error.code];
	const message = rule?.messages[getConstraintName(error)];
	return message ? new rule.HttpError(message) : error;
}

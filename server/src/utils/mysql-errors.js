import { BadRequestError, ConflictError } from "../errors/http-errors.js";

const MYSQL_ERRORS = {
	ER_DUP_ENTRY: {
		HttpError: ConflictError,
		messages: {
			uq_users_email: "Email is already registered",
			uq_budgets_user_period: "A budget already exists for that month",
		},
	},
	ER_NO_REFERENCED_ROW_2: {
		HttpError: BadRequestError,
		messages: {
			fk_transactions_category: "Category does not exist",
		},
	},
	ER_ROW_IS_REFERENCED_2: {
		HttpError: ConflictError,
		messages: {
			fk_transactions_category: "Category has transactions and cannot be deleted",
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

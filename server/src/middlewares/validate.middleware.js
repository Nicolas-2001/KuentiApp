import { BadRequestError } from "../errors/http-errors.js";

export const validate = (schemas) => (req, res, next) => {
	const allErrors = [];
	req.validated = {};

	for (const [source, schema] of Object.entries(schemas)) {
		const result = schema.safeParse(req[source]);

		if (result.success) {
			req.validated[source] = result.data;
		} else {
			const errors = result.error.issues.map((issue) => ({
				field: issue.path.join(".") || source,
				message: issue.message,
			}));
			allErrors.push(...errors);
		}
	}

	if (allErrors.length) throw new BadRequestError("Datos inválidos", allErrors);
	next();
};

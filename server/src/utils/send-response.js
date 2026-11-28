export const sendResponse = {
	success(res, statusCode = 200, data = null, message = "OK") {
		return res.status(statusCode).json({ success: true, message, data });
	},
	error(res, statusCode = 400, message = "Error", errors = null) {
		const body = { success: false, message };
		if (errors) body.errors = errors;
		return res.status(statusCode).json(body);
	},
};

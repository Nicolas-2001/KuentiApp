import { sendResponse } from "../utils/send-response.js";
import { verifyAccessToken } from "../utils/jwt.js";

export function requireAuth(req, res, next) {
	const token = req.cookies?.token;

	if (typeof token !== "string" || !token) {
		sendResponse.error(res, 401, "Debes iniciar sesión");
		return;
	}

	let payload;

	try {
		payload = verifyAccessToken(token);
	} catch {
		sendResponse.error(res, 401, "La sesión no es válida o expiró");
		return;
	}

	if (typeof payload?.sub !== "string" || typeof payload.exp !== "number") {
		sendResponse.error(res, 401, "La sesión no es válida o expiró");
		return;
	}

	req.user = { id: payload.sub };

	next();
}

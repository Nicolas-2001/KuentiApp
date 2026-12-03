import { registerUser, loginUser, getUserById } from "./auth.service.js";
import { signAccessToken } from "../../utils/jwt.js";
import { sendResponse } from "../../utils/send-response.js";
import { ENVIRONMENT } from "../../configs/environment.js";

const SESSION_COOKIE = "token";

const sessionCookieOptions = {
	httpOnly: true,
	secure: ENVIRONMENT.NODE_ENV === "production",
	sameSite: "lax",
	path: "/",
};

export async function register(req, res) {
	const { name, email, password } = req.validated.body;
	const userId = await registerUser({ name, email, password });
	const { token, expiresAt } = signAccessToken(userId);
	res.cookie(SESSION_COOKIE, token, { ...sessionCookieOptions, expires: expiresAt });
	return sendResponse.success(
		res,
		201,
		{ user: { id: userId, name, email } },
		"Usuario registrado correctamente",
	);
}

export async function login(req, res) {
	const { email, password } = req.validated.body;
	const { id, name, email: userEmail } = await loginUser({ email, password });
	const { token, expiresAt } = signAccessToken(id);
	res.cookie(SESSION_COOKIE, token, { ...sessionCookieOptions, expires: expiresAt });
	return sendResponse.success(
		res,
		200,
		{ user: { id, name, email: userEmail } },
		"Sesión iniciada correctamente",
	);
}

export async function logout(req, res) {
	res.clearCookie(SESSION_COOKIE, sessionCookieOptions);
	return sendResponse.success(res, 200, null, "Sesión cerrada correctamente");
}

export async function getMe(req, res) {
	const { id } = req.user;
	const user = await getUserById({ id });
	return sendResponse.success(res, 200, { user }, "Usuario actual obtenido correctamente");
}

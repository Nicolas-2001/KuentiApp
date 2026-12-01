import jwt from "jsonwebtoken";
import { ENVIRONMENT } from "../configs/environment.js";

export function signAccessToken(userId) {
	const token = jwt.sign({}, ENVIRONMENT.JWT_SECRET, {
		subject: String(userId),
		algorithm: ENVIRONMENT.JWT_ALGORITHM,
		expiresIn: ENVIRONMENT.JWT_EXPIRES_IN,
	});
	const { exp } = jwt.decode(token);
	return { token, expiresAt: new Date(exp * 1000) };
}

export function verifyAccessToken(token) {
	return jwt.verify(token, ENVIRONMENT.JWT_SECRET, {
		algorithms: [ENVIRONMENT.JWT_ALGORITHM],
	});
}

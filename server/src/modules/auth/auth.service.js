import argon2 from "argon2";
import { createUser, findActiveUserByEmail } from "./auth.repository.js";

export async function registerUser({ name, email, password }) {
	const passwordHash = await argon2.hash(password);
	return createUser({ name, email, passwordHash });
}

export async function getUserByEmail(email) {
	const user = await findActiveUserByEmail(email);
	return user;
}

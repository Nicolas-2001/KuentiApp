import argon2 from "argon2";
import { createUser, findActiveUserByEmail, findActiveUserById } from "./auth.repository.js";
import { UnauthorizedError } from "../../errors/http-errors.js";

const DUMMY_PASSWORD_HASH = await argon2.hash(
	"$argon2id$v=19$m=19456,t=2,p=1$Dl4JJlXEr942mAW0Jg6mVQ$YsQaSoKg4mJGIDgMuZUAPHT987FoS5O9Ucyc+jTGL5g",
);

export async function registerUser({ name, email, password }) {
	const passwordHash = await argon2.hash(password);
	return createUser({ name, email, passwordHash });
}

export async function loginUser({ email, password }) {
	const user = await findActiveUserByEmail(email);
	const isPasswordValid = await argon2.verify(
		user?.passwordHash ?? DUMMY_PASSWORD_HASH,
		password,
	);
	if (!user || !isPasswordValid) {
		throw new UnauthorizedError("Correo o contraseña incorrectos");
	}
	return { id: user.id, name: user.name, email: user.email };
}

export async function getUserById({ id }) {
	const user = await findActiveUserById(id);
	if (!user) {
		throw new UnauthorizedError("Usuario no encontrado");
	}
	return { id: user.id, name: user.name, email: user.email };
}

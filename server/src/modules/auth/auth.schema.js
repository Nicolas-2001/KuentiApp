import { z } from "zod";

const email = z
	.string("El correo es obligatorio")
	.trim()
	.toLowerCase()
	.pipe(z.email("El correo no es válido").max(254, "El correo debe tener máximo 254 caracteres"));

export const registerSchema = z.object({
	name: z
		.string("El nombre es obligatorio")
		.trim()
		.min(1, "El nombre es obligatorio")
		.max(100, "El nombre debe tener máximo 100 caracteres"),
	email,
	password: z
		.string("La contraseña es obligatoria")
		.max(128, "La contraseña debe tener máximo 128 caracteres")
		.refine((value) => [...value].length >= 8, "Debe tener al menos 8 caracteres")
		.refine((value) => value === value.trim(), "No puede empezar ni terminar con espacios")
		.regex(/\p{Lu}/u, "Debe incluir una mayúscula")
		.regex(/\p{Nd}/u, "Debe incluir un número")
		.regex(/[\p{P}\p{S}]/u, "Debe incluir un símbolo (por ejemplo: ! @ # $ % & * ?)"),
});

export const loginSchema = z.object({
	email,
	password: z
		.string("La contraseña es obligatoria")
		.min(1, "La contraseña es obligatoria")
		.max(128, "La contraseña debe tener máximo 128 caracteres"),
});

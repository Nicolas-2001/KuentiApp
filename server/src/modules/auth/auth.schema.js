import { z } from "zod";

const email = z
	.string("Email is required")
	.trim()
	.toLowerCase()
	.pipe(z.email("Invalid email").max(254, "Email must be at most 254 characters"));

export const registerSchema = z.object({
	name: z
		.string("Name is required")
		.trim()
		.min(1, "Name is required")
		.max(100, "Name must be at most 100 characters"),
	email,
	password: z
		.string("Password is required")
		.max(128, "Password must be at most 128 characters")
		.refine((value) => [...value].length >= 8, "Password must be at least 8 characters")
		.refine((value) => value === value.trim(), "Password cannot start or end with spaces")
		.regex(/\p{Lu}/u, "Password must include an uppercase letter")
		.regex(/\p{Nd}/u, "Password must include a number")
		.regex(/[\p{P}\p{S}]/u, "Password must include a symbol (for example: ! @ # $ % & * ?)"),
});

export const loginSchema = z.object({
	email,
	password: z
		.string("Password is required")
		.min(1, "Password is required")
		.max(128, "Password must be at most 128 characters"),
});

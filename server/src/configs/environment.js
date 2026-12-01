import "dotenv/config";
import { z } from "zod";

const rawEnv = Object.fromEntries(Object.entries(process.env).filter(([, value]) => value !== ""));

const envSchema = z.object({
	PORT: z.coerce.number().int().positive().default(3000),
	NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
	DB_HOST: z.string(),
	DB_PORT: z.coerce.number().int().positive(),
	DB_USER: z.string(),
	DB_PASSWORD: z.string(),
	DB_NAME: z.string(),
	DB_WAIT_FOR_CONNECTIONS: z.stringbool().default(true),
	DB_CONNECTION_LIMIT: z.coerce.number().int().positive().default(10),
	DB_QUEUE_LIMIT: z.coerce.number().int().min(0).default(0),
	CORS_ORIGIN: z.string(),
	JWT_SECRET: z.string().min(32, "must be at least 32 characters long"),
	JWT_EXPIRES_IN: z.string().default("1h"),
	JWT_ALGORITHM: z.enum(["HS256", "HS384", "HS512"]).default("HS256"),
});

const result = envSchema.safeParse(rawEnv);

if (!result.success) {
	console.error("Invalid environment variables:");
	for (const issue of result.error.issues) {
		console.error(`  - ${issue.path.join(".")}: ${issue.message}`);
	}
	process.exit(1);
}

export const ENVIRONMENT = Object.freeze(result.data);

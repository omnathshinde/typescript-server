import "dotenv/config";

import { z } from "zod";

import logger from "./logger.js";

const envSchema = z.object({
	NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
	PORT: z.coerce.number().default(3000),
	HOST: z.string().default("localhost"),
	HTTPS: z.enum(["true", "false"]).transform((value) => value === "true"),

	SSL_KEY_PATH: z.string().default("./certs/key.pem"),
	SSL_CERT_PATH: z.string().default("./certs/cert.pem"),

	DATABASE_URL: z.url(),

	REDIS_HOST: z.string().default("127.0.0.1"),
	REDIS_PORT: z.coerce.number().default(6379),

	JWT_SECRET_KEY: z.string().min(10, "JWT_SECRET_KEY is too short"),
	JWT_EXPIRES_IN: z.string().default("1d"),
	JWT_REFRESH_SECRET_KEY: z.string().min(10, "JWT_REFRESH_SECRET_KEY is too short"),
	JWT_REFRESH_EXPIRES_IN: z.string().default("7d"),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
	logger.error({ "Invalid environment variables:": parsedEnv.error });

	process.exit(1);
}

const env = parsedEnv.data;

export default env;

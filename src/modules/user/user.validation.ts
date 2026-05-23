import { z } from "zod";

const UserSchema = z.object({
	name: z.string().min(3, "Name must be at least 3 characters"),
	email: z.email("Invalid email address"),
	username: z.string().min(3, "Name must be at least 3 characters"),
	password: z.string().min(6, "Password must be at least 6 characters"),
});

const userIdSchema = z.object({ id: z.string() });

export const create = z.object({
	body: UserSchema,
});

export const userId = z.object({
	params: userIdSchema,
});

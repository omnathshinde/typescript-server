import { Request, Response } from "express";

import prisma from "#src/configs/prisma.js";

export const getAll = async (_req: Request, res: Response) => {
	const users = await prisma.user.findMany();
	return res.sendSuccess(200, "Users fetched successfully", users);
};

export const getOne = async (_req: Request, res: Response) => {
	const { params } = res.locals.validated;
	const user = await prisma.user.findUnique({
		where: { id: params.id },
	});
	if (!user) {
		res.sendError(404, "User not found");
	}
	return res.sendSuccess(200, "User fetched successfully", user);
};

export const create = async (req: Request, res: Response) => {
	const user = await prisma.user.create({
		data: {
			name: req.body.name,
			email: req.body.email,
			password: req.body.password,
		},
	});
	return res.sendSuccess(201, "User created Successfully", user);
};

export const destory = async (_req: Request, res: Response) => {
	const { params } = res.locals.validated;
	const user = await prisma.user.findUnique({
		where: { id: params.id },
	});
	if (!user) {
		return res.sendError(404, "User not found");
	}
	await prisma.user.delete({ where: { id: params.id } });
	return res.sendSuccess(200, "User deleted successfully", null);
};

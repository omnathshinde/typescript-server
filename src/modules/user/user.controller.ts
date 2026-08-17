import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import prisma from "#src/configs/prisma.js";

export const getAll = async (_req: Request, res: Response) => {
	const users = await prisma.user.findMany();
	return res.sendSuccess(StatusCodes.OK, "Users fetched successfully", users);
};

export const getOne = async (_req: Request, res: Response) => {
	const { params } = res.locals.validated;
	const user = await prisma.user.findUnique({
		where: { id: params.id, status: true },
	});
	if (!user) {
		res.sendError(StatusCodes.NOT_FOUND, "User not found");
	}
	return res.sendSuccess(StatusCodes.OK, "User fetched successfully", user);
};

export const create = async (req: Request, res: Response) => {
	const user = await prisma.user.create({
		data: {
			name: req.body.name,
			email: req.body.email,
			username: req.body.username,
			password: req.body.password,
		},
	});
	return res.sendSuccess(StatusCodes.CREATED, "User created Successfully", user);
};

export const destroy = async (_req: Request, res: Response) => {
	const { params } = res.locals.validated;
	const user = await prisma.user.findUnique({
		where: { id: params.id, status: true },
	});
	if (!user) {
		return res.sendError(StatusCodes.NOT_FOUND, "User not found");
	}
	await prisma.user.delete({ where: { id: params.id } });
	return res.sendSuccess(200, "User deleted successfully", null);
};

export const restore = async (_req: Request, res: Response) => {
	const { params } = res.locals.validated;
	const user = await prisma.user.findFirst({
		where: {
			id: params.id,
			status: false,
		},
	});

	if (!user) {
		return res.sendError(StatusCodes.NOT_FOUND, "Deleted user not found");
	}

	const restoredUser = await prisma.user.update({
		where: {
			id: params.id,
		},
		data: {
			status: true,
			deletedAt: null,
			deletedBy: null,
		},
	});

	return res.sendSuccess(StatusCodes.OK, "User restored successfully", restoredUser);
};

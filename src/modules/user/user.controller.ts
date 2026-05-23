import { Request, Response } from "express";

import prisma from "#src/configs/prisma.js";

export const getAll = async (_req: Request, res: Response) => {
	const users = await prisma.user.findMany();
	return res.status(200).json({
		success: true,
		message: "Users fetched successfully",
		data: users,
	});
};

export const create = async (req: Request, res: Response) => {
	const user = await prisma.user.create({
		data: {
			name: req.body.name,
			email: req.body.email,
			password: req.body.password,
		},
	});

	return res.status(201).json({
		success: true,
		message: "User created successfully",
		data: user,
	});
};

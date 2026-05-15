import { Request, Response } from "express";

export const getAll = (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "Get All Users",
		data: [],
	});
};

export const create = (req: Request, res: Response) => {
	res.status(201).json({
		success: true,
		message: "User Created",
		data: req.body,
	});
};

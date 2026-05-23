import { Prisma } from "@prisma/client";
import type { NextFunction, Request, Response } from "express";
import type { HttpError } from "http-errors";
import { StatusCodes } from "http-status-codes";

import prismaErrorHandler from "#src/base/errors/prismaError.js";

export default (
	error:
		| (HttpError & {
				errors?: unknown;
		  })
		| Prisma.PrismaClientKnownRequestError
		| Prisma.PrismaClientValidationError,
	req: Request,
	res: Response,
	_next: NextFunction,
) => {
	req.log.error(error);
	if (error instanceof Prisma.PrismaClientValidationError) {
		return res.status(StatusCodes.BAD_REQUEST).json({
			success: false,
			statusCode: StatusCodes.BAD_REQUEST,
			message: "Invalid request data",
			errors: null,
		});
	}

	if (error instanceof Prisma.PrismaClientKnownRequestError) {
		const prismaError = prismaErrorHandler(error);
		return res.status(prismaError.statusCode).json({
			success: false,
			statusCode: prismaError.statusCode,
			message: prismaError.message,
			errors: null,
		});
	}

	const statusCode = error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;
	return res.status(statusCode).json({
		success: false,
		statusCode,
		message: error.message || "Internal Server Error",
		errors: error.errors || null,
	});
};

import type { NextFunction, Request, Response } from "express";
import createHttpError from "http-errors";
import { StatusCodes } from "http-status-codes";

import type { ApiSuccessResponse } from "#src/@types/api.types.js";

export default (_req: Request, res: Response, next: NextFunction) => {
	res.sendSuccess = <T>(statusCode = StatusCodes.OK, message = "Success", data: T) => {
		const response: ApiSuccessResponse<T> = {
			success: true,
			statusCode,
			message,
			data,
		};
		return res.status(statusCode).json(response);
	};

	res.sendError = (
		statusCode = StatusCodes.INTERNAL_SERVER_ERROR,
		message = "Internal Server Error",
		errors = null,
	) => {
		throw createHttpError(statusCode, message, {
			errors,
		});
	};

	next();
};

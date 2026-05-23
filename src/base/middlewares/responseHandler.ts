import type { NextFunction, Request, Response } from "express";
import createHttpError from "http-errors";

import type { ApiSuccessResponse } from "#src/@types/api.types.js";

export default (_req: Request, res: Response, next: NextFunction) => {
	res.sendSuccess = <T>(statusCode = 200, message = "Success", data: T) => {
		const response: ApiSuccessResponse<T> = {
			success: true,
			statusCode,
			message,
			data,
		};
		return res.status(statusCode).json(response);
	};

	res.sendError = (statusCode = 500, message = "Internal Server Error", errors = null) => {
		throw createHttpError(statusCode, message, {
			errors,
		});
	};

	next();
};

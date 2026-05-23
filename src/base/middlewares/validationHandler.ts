import type { NextFunction, Request, Response } from "express";
import type { ZodType } from "zod";

export default (schema: ZodType) => (req: Request, res: Response, next: NextFunction) => {
	const result = schema.safeParse({
		body: req.body,
		params: req.params,
		query: req.query,
	});

	if (!result.success) {
		return res.sendError(400, "Validation failed", result.error.flatten().fieldErrors);
	}
	res.locals.validated = result.data;
	next();
};

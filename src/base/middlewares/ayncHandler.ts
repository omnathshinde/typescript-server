import type { NextFunction, Request, Response } from "express";

export default (fn: (_req: Request, _res: Response, _next: NextFunction) => Promise<unknown>) => {
	return (req: Request, res: Response, next: NextFunction) => {
		Promise.resolve(fn(req, res, next)).catch(next);
	};
};

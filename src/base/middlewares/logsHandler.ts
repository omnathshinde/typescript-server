import { randomUUID } from "node:crypto";

import { Request } from "express";
import { Response } from "express";
import { pinoHttp } from "pino-http";

import logger from "#src/configs/logger.js";

export default pinoHttp({
	logger,
	quietReqLogger: true,
	genReqId(req, res) {
		const id = req.headers["x-request-id"] || randomUUID();
		res.setHeader("x-request-id", id as string);
		return id;
	},

	customLogLevel(_req, res, err) {
		if (res.statusCode >= 500 || err) {
			return "error";
		}
		if (res.statusCode >= 400) {
			return "warn";
		}
		return "info";
	},

	customSuccessObject(req: Request, res: Response) {
		return {
			contentLength: Number(res.getHeader("content-length") || 0),
			httpVersion: req.httpVersion,
			ip: req.ip || req.socket?.remoteAddress || req?.connection?.remoteAddress || null,
			method: req.method,
			referrer: req.headers.referer || req.headers.referrer || null,
			responseTime: Reflect.get(res, "responseTime") || null,
			status: res.statusCode,
			url: req.originalUrl || req.url,
			userAgent: req.headers["user-agent"] || null,
			requestId: req.id,
			timestamp: new Date().toLocaleString("en-GB", {
				day: "2-digit",
				month: "2-digit",
				year: "numeric",
				hour: "2-digit",
				minute: "2-digit",
				second: "2-digit",
				hour12: false,
			}),
		};
	},

	customErrorObject(req: Request, res: Response, error) {
		return {
			contentLength: Number(res.getHeader("content-length") || 0),
			httpVersion: req.httpVersion,
			ip: req.ip || req.socket?.remoteAddress || req?.connection?.remoteAddress || null,
			method: req.method,
			referrer: req.headers.referer || req.headers.referrer || null,
			responseTime: Reflect.get(res, "responseTime") || null,
			status: res.statusCode,
			url: req.originalUrl || req.url,
			userAgent: req.headers["user-agent"] || null,
			requestId: req.id,
			error: {
				message: error.message,
				stack: error.stack,
			},
		};
	},

	customSuccessMessage(req, _res) {
		return `${req.method} ${req.url} completed`;
	},
	customErrorMessage(req, _res, _err) {
		return `${req.method} ${req.url} failed`;
	},

	serializers: {
		req: () => undefined,
		res: () => undefined,
		err: () => undefined,
	},

	autoLogging: true,
});

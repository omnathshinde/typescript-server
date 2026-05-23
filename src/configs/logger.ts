import fs from "node:fs";
import path from "node:path";

import pino from "pino";

const logDir = path.join(process.cwd(), "logs");

if (!fs.existsSync(logDir)) {
	fs.mkdirSync(logDir, { recursive: true });
}

const transport = pino.transport({
	targets: [
		{
			target: "pino-pretty",
			level: "info",
			options: {
				colorize: true,
				translateTime: "SYS:dd-mm-yyyy HH:MM:ss.l",
				ignore: "pid,hostname",
			},
		},
		{
			target: "pino/file",
			level: "info",
			options: {
				destination: path.join(logDir, "app.log"),
				mkdir: true,
				append: true,
			},
		},
		{
			target: "pino/file",
			level: "error",
			options: {
				destination: path.join(logDir, "error.log"),
				mkdir: true,
				append: true,
			},
		},
		{
			target: "pino/file",
			level: "warn",
			options: {
				destination: path.join(logDir, "warn.log"),
				mkdir: true,
				append: true,
			},
		},
	],
});

const logger = pino(
	{
		level: "info",
		redact: {
			paths: ["password", "token", "authorization", "req.headers.authorization"],
			censor: "***",
		},
		timestamp: pino.stdTimeFunctions.isoTimeNano,
		serializers: {
			err: pino.stdSerializers.err,
			req: pino.stdSerializers.req,
			res: pino.stdSerializers.res,
		},
	},
	transport,
);

export default logger;

import fs from "node:fs";
import http from "node:http";
import https from "node:https";

import app from "#src/app.js";
import { env } from "#src/configs/env.js";

let server;

if (env.HTTPS) {
	try {
		if (!env.SSL_KEY_PATH || !env.SSL_CERT_PATH) {
			throw new Error("SSL paths are missing");
		}

		if (!fs.existsSync(env.SSL_KEY_PATH)) {
			throw new Error(`SSL key file not found: ${env.SSL_KEY_PATH}`);
		}

		if (!fs.existsSync(env.SSL_CERT_PATH)) {
			throw new Error(`SSL cert file not found: ${env.SSL_CERT_PATH}`);
		}

		const sslOptions = {
			key: fs.readFileSync(env.SSL_KEY_PATH),
			cert: fs.readFileSync(env.SSL_CERT_PATH),
		};

		server = https.createServer(sslOptions, app);

		console.log("🔐 HTTPS server enabled");
	} catch (error) {
		console.error("❌ HTTPS setup failed:", error);
		process.exit(1);
	}
} else {
	server = http.createServer(app);
	console.log("🌍 HTTP server enabled");
}

// 🚀 Start Server
server.listen(env.PORT, () => {
	console.log(`
    🚀 Server Running Environment : ${env.NODE_ENV}
    🔗 URL : ${env.HTTPS ? "https" : "http"}://${env.HOST}:${env.PORT}
	`);
});

// ⚠️ Graceful Shutdown
process.on("SIGINT", async () => {
	console.log("🛑 Gracefully shutting down...");
	server.close(() => {
		process.exit(0);
	});
});

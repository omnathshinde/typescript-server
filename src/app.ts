import express from "express";

import errorHandler from "#src/base/middlewares/errorHandler.js";
import logsHandler from "#src/base/middlewares/logsHandler.js";
import responseHandler from "#src/base/middlewares/responseHandler.js";
import routes from "#src/routes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(logsHandler);
app.use(responseHandler);
app.use("", routes);

app.get("/health", (_req: express.Request, res: express.Response) => {
	return res.status(200).json({ status: "ok" });
});

app.use((_req: express.Request, res: express.Response) => {
	return res.status(404).json({ message: "API is running", author: "Omnath Shinde" });
});

app.use(errorHandler);
export default app;

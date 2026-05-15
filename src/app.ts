import express from "express";

import routes from "#src/routes.js";

const app = express();

app.use(express.json());

app.use("", routes);

app.use((_req, res) => {
	return res.status(404).json({ message: "API is running", author: "Omnath Shinde" });
});

export default app;

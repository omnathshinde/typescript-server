import express from "express";

import userRoutes from "#src/routes/user.routes.js";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
	res.status(200).json({
		success: true,
		message: "Express TypeScript Server Running",
	});
});

app.use("/api/users", userRoutes);

export default app;

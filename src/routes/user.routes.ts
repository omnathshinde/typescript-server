import type { Request, Response } from "express";
import { Router } from "express";

const router = Router();

router.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "Get All Users",
		data: [],
	});
});

router.post("/", (req: Request, res: Response) => {
	res.status(201).json({
		success: true,
		message: "User Created",
		data: req.body,
	});
});

export default router;

import express from "express";
import type { Request, Response } from "express";

const app = express();

const PORT = 3000;

app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: "Express TypeScript Server Running",
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});

import { Router } from "express";

import userRoutes from "#src/modules/user/user.routes.js";

const router = Router();

router.use("/user", userRoutes);

export default router;
